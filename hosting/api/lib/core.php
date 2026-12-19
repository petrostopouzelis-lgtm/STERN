<?php
/** Settings, database and text helpers, shared by the content API and the admin. PHP 8.1 or newer. */
declare(strict_types=1);

ini_set('display_errors', '0'); // errors go to the host's log, never into a page
mb_internal_encoding('UTF-8');

const API_DIR = __DIR__ . '/..';

/** A setting from api/config.php. */
function setting(string $name): mixed
{
    static $config = null;
    if ($config === null) {
        $file = API_DIR . '/config.php';
        if (!is_file($file)) {
            throw new RuntimeException('api/config.php is missing: copy config.example.php and fill it in.');
        }
        $config = (require $file) + (require API_DIR . '/config.example.php');
    }
    return $config[$name] ?? '';
}

/** Facts about this build (company, addresses), written by scripts/build-static.mjs. */
function site(string $name): mixed
{
    static $site = null;
    $site ??= json_decode((string) file_get_contents(__DIR__ . '/site.json'), true, 512, JSON_THROW_ON_ERROR);
    return $site[$name] ?? null;
}

function db(): PDO
{
    static $pdo = null;
    $pdo ??= new PDO(
        sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', setting('db_host'), (int) setting('db_port'), setting('db_name')),
        (string) setting('db_user'),
        (string) setting('db_password'),
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]
    );
    return $pdo;
}

/** Table name with the prefix from config.php. */
function table(string $name): string
{
    $prefix = (string) setting('table_prefix');
    if (!preg_match('/^[A-Za-z0-9_]*$/', $prefix)) {
        throw new RuntimeException('table_prefix in api/config.php may only have letters, digits and _.');
    }
    return $prefix . $name;
}

/** Runs a query with its values bound (never put a value into $sql itself). */
function query(string $sql, array $values = []): PDOStatement
{
    $statement = db()->prepare($sql);
    $statement->execute($values);
    return $statement;
}

function table_missing(PDOException $error): bool
{
    return $error->getCode() === '42S02';
}

/** Creates the tables that aren't there yet. */
function create_tables(): void
{
    $sql = preg_replace('/^--.*$/m', '', (string) file_get_contents(__DIR__ . '/schema.sql'));
    foreach (array_filter(array_map('trim', explode(';', $sql))) as $statement) {
        db()->exec(str_replace('{prefix}', table(''), $statement));
    }
}

/** Text -> safe in HTML, also inside attributes. */
function h(mixed $text): string
{
    return htmlspecialchars((string) $text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** JSON that can stand inside a <script> element. */
function script_json(mixed $value): string
{
    return json_encode($value, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP);
}

/* ---------- post text: the same format as lib/rich-text.js ---------- */

/** Post text -> escaped HTML (headings, lists, highlighted words, paragraphs). */
function rich_text_html(string $text): string
{
    $inline = fn (string $line): string => preg_replace('/==(.+?)==/u', '<strong>$1</strong>', h(trim(preg_replace('/\s+/u', ' ', $line))));
    $html = '';
    foreach (preg_split('/\n\s*\n/', str_replace(["\r\n", "\r"], "\n", $text)) as $block) {
        $block = trim($block);
        if ($block === '') {
            continue;
        }
        if (str_starts_with($block, '## ')) {
            $html .= '<h2>' . $inline(substr($block, 3)) . '</h2>';
            continue;
        }
        $lines = array_values(array_filter(array_map('trim', explode("\n", $block)), fn ($line) => $line !== ''));
        $items = array_filter($lines, fn ($line) => preg_match('/^[-•]\s/u', $line) === 1);
        $html .= count($items) === count($lines)
            ? '<ul>' . implode('', array_map(fn ($line) => '<li>' . $inline(mb_substr($line, 2)) . '</li>', $lines)) . '</ul>'
            : '<p>' . $inline($block) . '</p>';
    }
    return $html;
}

/** Text -> meta description, as describe() in lib/seo.js: whole sentences up to 160 characters, else cut at a word. */
function describe(string $text, int $max = 160): string
{
    $full = trim(preg_replace('/\s+/u', ' ', $text));
    if (mb_strlen($full) <= $max) {
        return $full;
    }
    preg_match_all('/[^.!?]+[.!?]+(\s|$)/u', $full, $sentences);
    $out = '';
    foreach ($sentences[0] as $sentence) {
        if (mb_strlen(trim($out . $sentence)) > $max) {
            break;
        }
        $out .= $sentence;
    }
    if (mb_strlen(trim($out)) >= 70) {
        return trim($out);
    }
    $cut = mb_substr($full, 0, $max - 1);
    $space = mb_strrpos($cut, ' ');
    return preg_replace('/[\s,;:–—-]+$/u', '', $space ? mb_substr($cut, 0, $space) : $cut) . '…';
}
