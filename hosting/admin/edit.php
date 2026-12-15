<?php
/** The form for a news post, job or care service: /admin/edit.php?type=…, with &slug=… for an existing one. */
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';
require __DIR__ . '/../api/lib/upload.php';

/** The site's icons a care service can have (public/icons). */
const CARE_ICONS = ['treatment-care', 'basic-care', 'home-care', 'domestic-help', 'preventative-care', 'additional-services', 'consultation', 'mobile-service'];

/** Longest text per field, in characters. */
const LIMITS = ['author' => 120, 'contact_name' => 120, 'contact_phone' => 60, 'contact_email' => 190, 'title' => 200, 'excerpt' => 1000, 'lead' => 2000, 'body' => 60000];

open_admin();
require_login();

$type = in_array($_GET['type'] ?? '', TYPES, true) ? $_GET['type'] : redirect('/admin/');
$slug = is_string($_GET['slug'] ?? null) ? $_GET['slug'] : '';
$existing = $slug !== '' ? find_item($type, $slug) : null;
if ($slug !== '' && !$existing) {
    redirect("/admin/?type=$type"); // deleted in the meantime
}

$values = $existing ?? empty_item($type);
$errors = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    [$sent, $errors] = read_form($type, $existing);
    if (!$errors) {
        $errors = store($sent, $existing);
    }
    if (!$errors) {
        flash(t($existing ? 'notice.updated' : 'notice.saved', ['title' => $sent['de_title']]));
        redirect("/admin/?type=$type");
    }
    // a chosen file is not sent back to the browser, so it has to be chosen again
    if (!isset($errors['image']) && ($_FILES['image']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
        $errors['image'] = 'imageAgain';
    }
    $values = $sent + $values;
    http_response_code(422);
}

show_form($type, $existing, $values, $errors);

/* ---------- reading and storing ---------- */

/** Start values of the form for a new item. */
function empty_item(string $type): array
{
    $values = array_fill_keys(ITEM_COLUMNS, '');
    $values['item_date'] = date('Y-m-d');
    if ($type === 'jobs') { // the two headings of the design's job post
        $values['de_body'] = "## Ihr Profil\n\n## Ihre Aufgaben";
        $values['en_body'] = "## Your profile\n\n## Your tasks";
    }
    if ($type === 'care') {
        $values['position'] = (int) query('SELECT MAX(position) FROM ' . table('items') . " WHERE type = 'care'")->fetchColumn() + 10;
    }
    return $values;
}

/** The sent form as [columns, errors by field]; the image comes later, in store(). */
function read_form(string $type, ?array $existing): array
{
    $values = ['type' => $type];
    $errors = [];
    $text = function (string $name, string $limit, bool $required = false) use (&$values, &$errors): void {
        $values[$name] = str_replace(["\r\n", "\r"], "\n", posted($name));
        if ($required && $values[$name] === '') {
            $errors[$name] = 'required';
        } elseif (mb_strlen($values[$name]) > LIMITS[$limit]) {
            $errors[$name] = 'tooLong';
        }
    };

    foreach (['de', 'en'] as $lang) {
        $text("{$lang}_title", 'title', true);
        $text("{$lang}_excerpt", 'excerpt', true);
        if ($type !== 'jobs') {
            $text("{$lang}_lead", 'lead');
        }
        $text("{$lang}_body", 'body');
    }

    if ($type === 'care') {
        $values['icon'] = in_array(posted('icon'), CARE_ICONS, true) ? posted('icon') : CARE_ICONS[0];
        $values['position'] = max(-9999, min(9999, (int) posted('position')));
    } else {
        $text('author', 'author');
        $values['item_date'] = posted('date');
        $parts = preg_match('/^(\d{4})-(\d{2})-(\d{2})$/D', $values['item_date'], $match) ? array_map('intval', $match) : null;
        if (!$parts || !checkdate($parts[2], $parts[3], $parts[1])) {
            $errors['date'] = 'date';
        }
    }
    if ($type === 'jobs') {
        foreach (['contact_name', 'contact_phone', 'contact_email'] as $name) {
            $text($name, $name);
        }
        if ($values['contact_email'] !== '' && !filter_var($values['contact_email'], FILTER_VALIDATE_EMAIL)) {
            $errors['contact_email'] = 'email';
        }
    }

    // the address is set once, so links to a post keep working
    $values['slug'] = $existing['slug'] ?? slugify(posted('slug') ?: (posted('en_title') ?: posted('de_title')));
    if ($values['slug'] === '') {
        $errors['slug'] = 'slug';
    } elseif (!$existing && find_item($type, $values['slug'])) {
        $errors['slug'] = 'slugTaken';
    }
    return [$values, $errors];
}

/** Stores the image and the row. Returns errors by field. */
function store(array $values, ?array $existing): array
{
    try {
        $image = store_upload('image', $values['slug']);
    } catch (UploadError $error) {
        return ['image' => $error->getMessage()];
    }
    if (!$image && !$existing) {
        return ['image' => 'imageMissing'];
    }
    $values['image'] = $image ?? $existing['image'];
    $values['mock'] = 0; // a saved sample counts as own content

    try {
        save_item($existing['id'] ?? null, $values);
    } catch (Throwable $error) {
        if ($image) {
            delete_unused_image($image);
        }
        if ($error instanceof PDOException && $error->getCode() === '23000') {
            return ['slug' => 'slugTaken']; // someone else was faster
        }
        throw $error;
    }
    if ($image && $existing) {
        delete_unused_image($existing['image']);
    }
    return [];
}

/** "Neues Pflege-Angebot für Familien" -> "neues-pflege-angebot-fuer-familien", as lib/slug.js (admin.js shows it while typing). */
function slugify(string $text): string
{
    $text = strtr(mb_strtolower($text), ['ä' => 'ae', 'ö' => 'oe', 'ü' => 'ue', 'ß' => 'ss', 'à' => 'a', 'á' => 'a', 'â' => 'a', 'ç' => 'c', 'è' => 'e', 'é' => 'e', 'ê' => 'e', 'ë' => 'e', 'í' => 'i', 'î' => 'i', 'ï' => 'i', 'ñ' => 'n', 'ó' => 'o', 'ô' => 'o', 'ú' => 'u', 'û' => 'u']);
    return trim(substr(trim(preg_replace('/[^a-z0-9]+/', '-', $text), '-'), 0, 80), '-');
}

/* ---------- the page ---------- */

function show_form(string $type, ?array $existing, array $values, array $errors): void
{
    $options = fn (string $name, array $more = []): array => $more + ['error' => $errors[$name] ?? null];
    $paths = site('paths')[$type];
    [$new, $newSub, $list] = [
        'news' => [t('form.newsTitle'), t('form.newsSub'), t('list.newsTitle')],
        'jobs' => [t('form.jobsTitle'), t('form.jobsSub'), t('list.jobsTitle')],
        'care' => [t('careForm.new'), t('careForm.newSub'), t('care.title')],
    ][$type];
    $title = $existing ? $existing['de_title'] : $new;

    panel_start($title, $type);
    page_head($title, $existing ? t($existing['hidden'] ? 'form.editSubHidden' : 'form.editSub') : $newSub, '', ["/admin/?type=$type", $list]);
    if ($errors) {
        echo notice(t('errors.summary'), 'danger');
    }

    echo '<form method="post" enctype="multipart/form-data" class="ad-form ad-form--single" data-entry data-unsaved="' . h(t('form.leaveWarning')) . '"><div class="ad-form-main">' . csrf_field();

    // image and details
    echo '<section class="ad-panel ad-formsec"><h2 class="ad-panel-title">' . h(t('form.basics')) . '</h2><div class="ad-basics">'
        . image_field($existing, $errors['image'] ?? null) . '<div class="ad-basics-fields">';
    if ($type === 'care') {
        echo field('icon', t('careForm.icon'), fn (string $attributes): string => "<select $attributes>" . implode('', array_map(
            fn (string $icon): string => "<option value=\"$icon\"" . ($values['icon'] === $icon ? ' selected' : '') . ">$icon</option>",
            CARE_ICONS
        )) . '</select>', ['hint' => t('careForm.iconHint')]);
        echo text_input('position', t('careForm.position'), (string) $values['position'], ['type' => 'number', 'hint' => t('careForm.positionHint'), 'attributes' => 'step="1" min="-9999" max="9999"']);
    } else {
        echo text_input('date', t('form.date'), (string) $values['item_date'], $options('date', ['type' => 'date', 'hint' => t('form.dateHint'), 'attributes' => 'max="2100-12-31" required']));
        echo text_input('author', t('form.author'), $values['author'], $options('author', ['hint' => t('form.authorHint'), 'optional' => true, 'attributes' => 'maxlength="120"']));
    }
    if ($existing) {
        echo '<div class="ad-field"><div class="ad-field-label"><span>' . h(t('form.slug')) . '</span></div><p class="ad-hint">' . h(t('form.slugFixed')) . '</p>'
            . '<p class="ad-readonly">' . h("{$paths['de']}/{$existing['slug']}") . '</p><p class="ad-hint">' . h("{$paths['en']}/{$existing['slug']}") . '</p></div>';
    } else {
        echo text_input('slug', t('form.slug'), $values['slug'], $options('slug', ['hint' => "{$paths['de']}/… " . t('form.slugHint'), 'attributes' => 'maxlength="80" autocomplete="off" spellcheck="false" data-slug']));
    }
    echo '</div></div></section>';

    if ($type === 'jobs') {
        echo '<section class="ad-panel ad-formsec"><div class="ad-formsec-head"><h2 class="ad-panel-title">' . h(t('form.contact')) . '</h2><p class="ad-hint">' . h(t('form.contactHint')) . '</p></div><div class="ad-grid-3">'
            . text_input('contact_name', t('form.contactName'), $values['contact_name'], $options('contact_name', ['hint' => t('form.contactNameHint')]))
            . text_input('contact_phone', t('form.contactPhone'), $values['contact_phone'], $options('contact_phone', ['type' => 'tel', 'hint' => '0176 …']))
            . text_input('contact_email', t('form.contactEmail'), $values['contact_email'], $options('contact_email', ['type' => 'email', 'hint' => 'name@…']))
            . '</div></section>';
    }

    // the text per language; admin.js turns the two parts into tabs and the long text into the editor
    foreach (['de' => t('form.langDe'), 'en' => t('form.langEn')] as $lang => $name) {
        echo "<section class=\"ad-panel ad-formsec\" data-lang=\"$lang\" data-lang-name=\"" . h($name) . '"><h2 class="ad-panel-title">' . h(t('form.text') . ": $name") . "</h2><div class=\"ad-textfields\" lang=\"$lang\">"
            . text_input("{$lang}_title", $type === 'jobs' ? t('form.jobTitle') : t('form.title'), $values["{$lang}_title"], $options("{$lang}_title", ['hint' => $type === 'jobs' ? t('form.jobTitleHint') : null, 'attributes' => 'maxlength="200" data-title']))
            . text_area("{$lang}_excerpt", t('form.excerpt'), $values["{$lang}_excerpt"], $options("{$lang}_excerpt", ['hint' => $type === 'care' ? t('care.excerptHint') : t('form.excerptHint')]))
            . ($type === 'jobs' ? '' : text_area("{$lang}_lead", t('form.lead'), $values["{$lang}_lead"], $options("{$lang}_lead", ['hint' => $type === 'care' ? t('care.leadHint') : t('form.leadHint'), 'optional' => true])))
            . text_area("{$lang}_body", t('form.body'), $values["{$lang}_body"], $options("{$lang}_body", ['hint' => $type === 'jobs' ? t('form.jobBodyHint') : t('form.bodyHint'), 'optional' => true, 'rows' => 12, 'attributes' => rich_attributes()]))
            . '</div></section>';
    }

    echo '</div><div class="ad-savebar"><p class="ad-savebar-status"></p><div class="ad-savebar-actions"><a href="/admin/?type=' . $type . '" class="ad-button ad-button--secondary">' . h(t('form.cancel')) . '</a>'
        . '<button type="submit" class="ad-button">' . h($existing ? t('form.save') : t('form.publish')) . '</button></div></div></form>';
    panel_end();
}

function image_field(?array $existing, ?string $error): string
{
    $image = $existing ? '<img src="' . h(image_url($existing['image'])) . '" alt="' . h(t('care.currentImage')) . '" class="ad-drop-photo" data-preview>' : '<img alt="" class="ad-drop-photo" data-preview hidden>';
    return field('image', t('form.image'), fn (string $attributes): string => "<div class=\"ad-drop has-image\" data-drop>$image<div class=\"ad-drop-bar\"><input type=\"file\" $attributes accept=\"image/jpeg,image/png,image/webp,image/avif\"></div></div>", [
        'hint' => $existing ? t('care.imageKeep') : t('form.imageRules'),
        'error' => $error,
    ]);
}

/** Labels of the editor's buttons for admin.js. */
function rich_attributes(): string
{
    $labels = [];
    foreach (['heading', 'list', 'mark'] as $tool) {
        $labels[$tool] = [t("form.format_$tool"), t("form.format_{$tool}_hint")];
    }
    return 'data-rich="' . h(json_encode($labels, JSON_UNESCAPED_UNICODE)) . '"';
}
