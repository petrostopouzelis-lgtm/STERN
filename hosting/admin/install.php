<?php
/**
 * First setup: creates the tables, the content to start with and the first admin
 * account. Asks for setup_key from api/config.php, and does nothing once there
 * is an account.
 */
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';
require __DIR__ . '/../api/lib/upload.php';

open_admin();

$problems = setup_problems();
if (!$problems && installed()) {
    redirect('/admin/login.php');
}

$error = null;
$username = posted('username');
if (!$problems && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $password = posted_password('password');
    if (!hash_equals((string) setting('setup_key'), posted('setup_key'))) {
        sleep(1); // slows down guessing
        $error = 'Der Einrichtungsschlüssel stimmt nicht. / The setup key is wrong.';
    } elseif ($username === '' || mb_strlen($username) > 60) {
        $error = 'Bitte einen Benutzernamen angeben. / Please enter a username.';
    } elseif ($code = password_error($password, posted_password('again'))) {
        $error = t("errors.$code");
    } else {
        create_tables();
        db()->beginTransaction();
        add_start_content(isset($_POST['samples']));
        query('INSERT INTO ' . table('users') . ' (username, password_hash) VALUES (?, ?)', [$username, password_hash($password, PASSWORD_DEFAULT)]);
        db()->commit();
        redirect('/admin/login.php');
    }
    http_response_code(422);
}

card_start('Einrichtung / Setup', 'Legt die Tabellen und das erste Konto an. / Creates the tables and the first account.');
foreach ($problems as $problem) {
    echo notice($problem, 'danger');
}
if (!$problems) {
    echo '<form method="post" class="ad-login-form">' . csrf_field() . ($error ? notice($error, 'danger') : '')
        . text_input('setup_key', 'Einrichtungsschlüssel / Setup key', '', ['type' => 'password', 'hint' => 'setup_key, api/config.php', 'attributes' => 'autocomplete="off" required'])
        . text_input('username', t('login.username'), $username, ['attributes' => 'autocomplete="username" maxlength="60" required'])
        . text_input('password', t('login.password'), '', ['type' => 'password', 'hint' => t('password.hint'), 'attributes' => 'autocomplete="new-password" minlength="12" required'])
        . text_input('again', t('password.again'), '', ['type' => 'password', 'attributes' => 'autocomplete="new-password" required'])
        . '<label class="ad-check"><input type="checkbox" name="samples" value="1"><span>Beispiel-News und -Stellen aus dem Design anlegen / Add the design\'s sample posts and jobs</span></label>'
        . '<button type="submit" class="ad-button ad-button--block">Einrichten / Set up</button></form>';
}
card_end();

/** What has to be put right on the host first, in German and English. */
function setup_problems(): array
{
    $problems = [];
    foreach (['pdo_mysql', 'mbstring', 'fileinfo', 'gd'] as $extension) {
        if (!extension_loaded($extension)) {
            $problems[] = "Die PHP-Erweiterung $extension fehlt. / The PHP extension $extension is missing.";
        }
    }
    if (!is_file(API_DIR . '/config.php')) {
        return [...$problems, 'api/config.php fehlt. / api/config.php is missing.'];
    }
    if (strlen((string) setting('setup_key')) < 20) {
        $problems[] = 'setup_key in api/config.php ist leer oder kürzer als 20 Zeichen. / setup_key in api/config.php is empty or shorter than 20 characters.';
    }
    if (!is_writable(media_dir())) {
        $problems[] = 'Der Ordner media fehlt oder ist nicht beschreibbar. / The media folder is missing or not writable.';
    }
    if (!$problems) {
        try {
            db();
        } catch (PDOException $error) {
            error_log('install: ' . $error->getMessage());
            $problems[] = 'Keine Verbindung zur Datenbank. Bitte die Angaben in api/config.php prüfen. / No connection to the database. Please check api/config.php.';
        }
    }
    return $problems;
}

/** True once there is an account. */
function installed(): bool
{
    try {
        return (bool) query('SELECT COUNT(*) FROM ' . table('users'))->fetchColumn();
    } catch (PDOException $error) {
        if ($error->getCode() === '42S02') { // no such table
            return false;
        }
        throw $error;
    }
}

function create_tables(): void
{
    $sql = preg_replace('/^--.*$/m', '', (string) file_get_contents(API_DIR . '/lib/schema.sql'));
    foreach (array_filter(array_map('trim', explode(';', $sql))) as $statement) {
        db()->exec(str_replace('{prefix}', table(''), $statement));
    }
}

/** The six care services, and on request the design's news posts and jobs (marked as samples). */
function add_start_content(bool $samples): void
{
    $seed = json_decode((string) file_get_contents(API_DIR . '/lib/seed.json'), true, 512, JSON_THROW_ON_ERROR);
    foreach ($samples ? TYPES : ['care'] as $type) {
        if (list_items($type, true)) {
            continue; // the database already has content, e.g. from another site sharing it
        }
        // oldest first: of two posts with the same date the site shows the later one first
        foreach ($type === 'care' ? $seed[$type] : array_reverse($seed[$type]) as $index => $item) {
            $values = [
                'type' => $type,
                'slug' => $item['slug'],
                'image' => $item['image'],
                'mock' => 1,
                'author' => $item['author'] ?? '',
                'item_date' => $item['date'] ?? null,
                'icon' => $type === 'care' ? $item['slug'] : null,
                'position' => $type === 'care' ? ($index + 1) * 10 : 0,
                'contact_name' => $item['contact']['name']['de'] ?? '',
                'contact_phone' => $item['contact']['mobile']['label'] ?? '',
                'contact_email' => $item['contact']['email'] ?? '',
            ];
            foreach (['de', 'en'] as $lang) {
                foreach (['title', 'excerpt', 'lead', 'body'] as $field) {
                    $values["{$lang}_$field"] = $item[$lang][$field] ?? '';
                }
            }
            save_item(null, $values);
        }
    }
}
