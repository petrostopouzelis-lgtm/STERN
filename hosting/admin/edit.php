<?php
/**
 * The form for a news post, job, internship or care service: /admin/edit.php?type=…, with
 * &slug=… for an existing one. The care services are a fixed set: only edited.
 */
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';
require __DIR__ . '/../api/lib/upload.php';

/** Longest text per field, in characters. */
const LIMITS = ['author' => 120, 'contact_name' => 120, 'contact_phone' => 60, 'contact_email' => 190, 'title' => 200, 'excerpt' => 1000, 'lead' => 2000, 'body' => 60000];

/** Words that appear on the site itself, so they follow the language tab, not the admin's language (SITE_WORDS in EntryForm.js). */
const SITE_WORDS = [
    'de' => ['button' => ['news' => 'Mehr erfahren', 'jobs' => 'Mehr erfahren', 'internships' => 'Mehr erfahren', 'care' => 'Mehr erfahren'], 'tags' => ['jobs' => 'Job', 'internships' => 'Ausbildung']],
    'en' => ['button' => ['news' => 'Learn More', 'jobs' => 'Learn More', 'internships' => 'Learn More', 'care' => 'Read More'], 'tags' => ['jobs' => 'Job', 'internships' => 'Internship']],
];

/** The fields that must be filled in, per language. */
const REQUIRED = ['de' => ['de_title', 'de_excerpt'], 'en' => ['en_title', 'en_excerpt']];

open_admin();
require_login();

$type = in_array($_GET['type'] ?? '', TYPES, true) ? $_GET['type'] : redirect('/admin/');
$slug = is_string($_GET['slug'] ?? null) ? $_GET['slug'] : '';
$existing = $slug !== '' ? find_item($type, $slug) : null;
if (!$existing && ($slug !== '' || $type === 'care')) {
    redirect("/admin/?type=$type"); // deleted in the meantime, or a new care service, which there can't be
}

$values = $existing ?? empty_item($type);
$errors = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    [$sent, $errors] = read_form($type, $existing);
    if (!$errors) {
        $errors = store($sent, $existing);
    }
    if (!$errors) {
        // with a link to it on the website, as ListNotices.js; a care service without its own page: the services page
        $view = match (true) {
            (bool) ($existing['hidden'] ?? false) => null,
            $type === 'care' => site('paths')['care']['de'] . (service_pages_open() ? "/{$sent['slug']}" : ''),
            default => site('paths')[$type]['de'] . "/{$sent['slug']}",
        };
        flash(t($existing ? 'notice.updated' : 'notice.saved', ['title' => $sent['de_title']]), $view);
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
    // the headings a new text starts with, as in app/admin/_components/EntryForm.js
    if ($type === 'jobs') {
        $values['de_body'] = "## Dein Profil\n\n## Deine Aufgaben";
        $values['en_body'] = "## Your profile\n\n## Your tasks";
    }
    if ($type === 'internships') {
        $values['de_body'] = "## Deine Ausbildung auf einen Blick\n\n## Das bringst du mit";
        $values['en_body'] = "## Your training at a glance\n\n## What you bring";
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
        $text("{$lang}_lead", 'lead'); // jobs and internships have no such field: empty
        $text("{$lang}_body", 'body');
    }

    if ($type !== 'care') {
        $text('author', 'author');
        $values['item_date'] = posted('date');
        $parts = preg_match('/^(\d{4})-(\d{2})-(\d{2})$/D', $values['item_date'], $match) ? array_map('intval', $match) : null;
        if (!$parts || !checkdate($parts[2], $parts[3], $parts[1])) {
            $errors['date'] = 'date';
        }
    }
    if (in_array($type, OPENINGS, true)) {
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
    } elseif (!$existing && find_at_address($type, $values['slug'])) {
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


/* ---------- the page: as EntryForm.js and CareForm.js of the Node admin ---------- */

function show_form(string $type, ?array $existing, array $values, array $errors): void
{
    $options = fn (string $name, array $more = []): array => $more + ['error' => $errors[$name] ?? null];
    $paths = site('paths')[$type];
    $opening = in_array($type, OPENINGS, true);
    $care = $type === 'care';
    [$new, $newSub, $list] = [
        'news' => [t('form.newsTitle'), t('form.newsSub'), t('list.newsTitle')],
        'jobs' => [t('form.jobsTitle'), t('form.jobsSub'), t('list.jobsTitle')],
        'internships' => [t('form.internshipsTitle'), t('form.internshipsSub'), t('list.internshipsTitle')],
        'care' => ['', '', t('care.back')],
    ][$type];
    $title = $existing ? $existing['de_title'] : $new;
    $sub = match (true) {
        $care => t('care.editSub', ['title' => $existing['de_title']]),
        $existing !== null => implode(' ', array_filter([t('form.editSub'), $existing['hidden'] ? t('form.editSubHidden') : '', $existing['mock'] ? t('form.editSubMock') : ''])),
        default => $newSub,
    };
    $missing = fn (string $lang): int => count(array_filter(REQUIRED[$lang], fn (string $name): bool => trim((string) $values[$name]) === ''));
    $tab = array_values(array_filter(['de', 'en'], fn (string $lang): bool => (bool) array_intersect_key($errors, array_flip(REQUIRED[$lang]))))[0] ?? 'de';

    panel_start($existing ? ($care ? "$title · " . t('care.title') : "$title · $list") : $title, $type);
    page_head($title, $sub, '', ["/admin/?type=$type", $list]);

    // for admin.js: the words it shows, and what it checks before sending (PHP checks again)
    $texts = [
        'kind' => $type,
        'editing' => $existing !== null,
        'sent' => $errors !== [],
        'sentErrors' => (object) $errors,
        'errors' => t_group('errors'),
        'form' => array_intersect_key(t_group('form'), array_flip(['langMissing', 'langMissingMany', 'langDone', 'statusMissing', 'statusMissingMany', 'statusReady', 'statusSave', 'statusUnchanged', 'leaveWarning', 'imageReplace', 'imageRemove', 'imageDrop'])),
        'care' => array_intersect_key(t_group('care'), array_flip(['statusReady', 'statusUnchanged', 'currentImage'])),
        'icons' => ['check' => icon('check', 14), 'circle' => icon('circle'), 'checkBig' => icon('check'), 'trash' => icon('trash'), 'image' => icon('image', 24), 'alert' => icon('alert', 18)],
    ];
    echo '<form method="post" enctype="multipart/form-data" novalidate class="ad-form" data-entry="' . h(script_json($texts)) . '">' . csrf_field() . '<div class="ad-form-main">';
    if ($errors) {
        echo '<div class="ad-notice ad-notice--danger" role="alert" data-summary>' . icon('alert', 18) . '<p>' . h(t('errors.summary')) . '</p></div>';
    }

    // image and details
    echo '<section class="ad-panel ad-formsec" aria-labelledby="sec-basics"><h2 id="sec-basics" class="ad-panel-title">' . h(t('form.basics')) . '</h2><div class="ad-basics">'
        . image_field($existing, $errors['image'] ?? null) . '<div class="ad-basics-fields">';
    if (!$care) {
        echo text_input('date', t('form.date'), (string) $values['item_date'], $options('date', ['type' => 'date', 'hint' => t('form.dateHint'), 'attributes' => 'max="2100-12-31" required']));
        echo text_input('author', t('form.author'), $values['author'], $options('author', ['hint' => t('form.authorHint'), 'optional' => true, 'attributes' => 'maxlength="120" autocomplete="name"']));
    }
    if ($existing) {
        $hint = $care ? (service_pages_open() ? t('care.addressHint') : t('care.addressHintOff')) : t('form.slugFixed');
        echo '<div class="ad-field"><div class="ad-field-label"><span>' . h($care ? t('care.address') : t('form.slug')) . '</span></div><p class="ad-hint">' . h($hint) . '</p>'
            . '<p class="ad-readonly ad-num">' . h("{$paths['de']}/{$existing['slug']}") . '</p><p class="ad-hint ad-num">' . h("{$paths['en']}/{$existing['slug']}") . '</p></div>';
    } else {
        echo address_field($paths, (string) $values['slug'], $errors['slug'] ?? null);
    }
    echo '</div></div></section>';

    if ($opening) {
        echo '<section class="ad-panel ad-formsec" aria-labelledby="sec-contact"><div class="ad-formsec-head"><h2 id="sec-contact" class="ad-panel-title">' . h(t('form.contact')) . '</h2><p class="ad-hint">' . h(t('form.contactHint')) . '</p></div><div class="ad-grid-3">'
            . text_input('contact_name', t('form.contactName'), $values['contact_name'], $options('contact_name', ['hint' => t('form.contactNameHint'), 'attributes' => 'autocomplete="off"']))
            . text_input('contact_phone', t('form.contactPhone'), $values['contact_phone'], $options('contact_phone', ['type' => 'tel', 'hint' => '0176 …', 'attributes' => 'autocomplete="off"']))
            . text_input('contact_email', t('form.contactEmail'), $values['contact_email'], $options('contact_email', ['type' => 'email', 'hint' => 'name@…', 'attributes' => 'autocomplete="off"']))
            . '</div></section>';
    }

    // the text, a tab per language
    echo '<section class="ad-panel ad-formsec" aria-labelledby="sec-text"><div class="ad-formsec-head ad-formsec-head--row"><h2 id="sec-text" class="ad-panel-title">' . h(t('form.text')) . '</h2>'
        . '<div class="ad-langtabs" role="tablist" aria-label="' . h(t('form.text')) . '">';
    foreach (['de' => t('form.langDe'), 'en' => t('form.langEn')] as $lang => $name) {
        $count = $missing($lang);
        $bad = (bool) array_intersect_key($errors, array_flip(REQUIRED[$lang]));
        $state = $count
            ? h(t($count === 1 ? 'form.langMissing' : 'form.langMissingMany', ['n' => $count]))
            : icon('check', 14) . '<span class="ad-sr">' . h(t('form.langDone')) . '</span>';
        echo "<button type=\"button\" role=\"tab\" id=\"tab-$lang\" aria-selected=\"" . ($tab === $lang ? 'true' : 'false') . "\" aria-controls=\"panel-$lang\" class=\"ad-langtab" . ($bad ? ' is-invalid' : '') . "\" data-lang=\"$lang\">"
            . h($name) . '<span class="ad-langtab-state' . ($count ? '' : ' is-done') . "\">$state</span></button>";
    }
    echo '</div></div>';
    foreach (['de', 'en'] as $lang) {
        echo "<div id=\"panel-$lang\" role=\"tabpanel\" aria-labelledby=\"tab-$lang\" lang=\"$lang\" class=\"ad-textfields\"" . ($tab === $lang ? '' : ' hidden') . '>'
            . text_input("{$lang}_title", $opening ? t("form.{$type}Name") : t('form.title'), $values["{$lang}_title"], $options("{$lang}_title", ['hint' => $opening ? t("form.{$type}NameHint") : null, 'attributes' => 'maxlength="200"']))
            . text_area("{$lang}_excerpt", t('form.excerpt'), $values["{$lang}_excerpt"], $options("{$lang}_excerpt", ['hint' => $care ? t('care.excerptHint') : t('form.excerptHint'), 'counter' => mb_strlen((string) $values["{$lang}_excerpt"])]))
            . ($opening ? '' : text_area("{$lang}_lead", t('form.lead'), $values["{$lang}_lead"], $options("{$lang}_lead", ['hint' => $care ? t('care.leadHint') : t('form.leadHint'), 'optional' => true])))
            . text_area("{$lang}_body", t('form.body'), $values["{$lang}_body"], $options("{$lang}_body", ['hint' => $opening ? t("form.{$type}BodyHint") : t('form.bodyHint'), 'optional' => true, 'rows' => 12, 'attributes' => rich_attributes()]))
            . '</div>';
    }
    echo '</section></div>';

    echo preview($type, $existing, $tab);

    // the save bar
    [$saveLabel, $workingLabel] = match (true) {
        $care => [t('care.save'), t('care.saving')],
        $existing !== null => [t('form.save'), t('form.saving')],
        default => [t('form.publish'), t('form.publishing')],
    };
    echo '<div class="ad-savebar"><p class="ad-savebar-status" aria-live="polite" data-status></p><div class="ad-savebar-actions">'
        . "<a href=\"/admin/?type=$type\" class=\"ad-button ad-button--secondary\" data-cancel>" . h(t('form.cancel')) . '</a>'
        . '<button type="submit" class="ad-button" data-working="' . h($workingLabel) . '">' . h($saveLabel) . '</button></div></div></form>';
    panel_end();
}

/** The address of a new item: made from the title (admin.js) or typed, with the German start of it in front and the English one under it. */
function address_field(array $paths, string $value, ?string $error): string
{
    $described = 'slug-hint' . ($error ? ' slug-error' : '');
    return '<div class="ad-field"><div class="ad-field-label"><label for="slug">' . h(t('form.slug')) . '</label></div>'
        . '<p id="slug-hint" class="ad-hint">' . h(t('form.slugHint')) . '</p>'
        . '<div class="ad-affix' . ($error ? ' is-invalid' : '') . '"><span class="ad-affix-pre" aria-hidden="true">' . h("{$paths['de']}/") . '</span>'
        . '<input id="slug" name="slug" value="' . h($value) . "\" maxlength=\"80\" autocomplete=\"off\" spellcheck=\"false\" aria-describedby=\"$described\"" . ($error ? ' aria-invalid="true"' : '') . ' data-slug></div>'
        . '<p class="ad-hint ad-num" data-slug-en="' . h("{$paths['en']}/") . '">' . h("{$paths['en']}/" . ($value !== '' ? $value : '…')) . '</p>'
        . ($error ? '<p id="slug-error" class="ad-error">' . h(t("errors.$error")) . '</p>' : '')
        . '</div>';
}

/** The image, as ImageDrop.js: drop a file or choose one; the photo in the 3:2 frame of the cards. admin.js shows a newly chosen one. */
function image_field(?array $existing, ?string $error): string
{
    $state = $existing
        ? '<img src="' . h(image_url($existing['image'])) . '" alt="" class="ad-drop-photo"><div class="ad-drop-bar"><span class="ad-drop-file"><span class="ad-drop-name">' . h(t('care.currentImage')) . '</span></span>'
            . '<span class="ad-drop-actions"><button type="button" class="ad-button ad-button--secondary ad-button--small" data-choose>' . h(t('form.imageReplace')) . '</button></span></div>'
        : '<label for="image" class="ad-drop-empty"><span class="ad-drop-icon" aria-hidden="true">' . icon('image', 24) . '</span><span class="ad-drop-title">' . h(t('form.imageDrop')) . '</span></label>';
    return '<div class="ad-field ad-image-field"><div class="ad-field-label"><label for="image">' . h(t('form.image')) . '</label></div>'
        . '<div class="ad-drop' . ($existing ? ' has-image' : '') . ($error ? ' is-invalid' : '') . '" data-drop' . ($existing ? ' data-current="' . h(image_url($existing['image'])) . '"' : '') . '>'
        . '<input id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" class="ad-drop-input" aria-describedby="image-rules' . ($error ? ' image-error' : '') . '"' . ($error ? ' aria-invalid="true"' : '') . '>'
        . $state . '</div>'
        . '<p id="image-rules" class="ad-hint">' . h($existing ? t('care.imageKeep') : t('form.imageRules')) . '</p>'
        . ($error ? '<p id="image-error" class="ad-error">' . h(t("errors.$error")) . '</p>' : '')
        . '</div>';
}

/**
 * The preview beside the form, as Preview.js: the card on the site and the result in Google, in
 * the language of the open tab. admin.js fills it in and keeps it up to date while typing.
 */
function preview(string $type, ?array $existing, string $lang): string
{
    $words = [];
    foreach (SITE_WORDS as $one => $site) {
        $button = $type !== 'care' || service_pages_open() ? $site['button'][$type] : null; // without their own pages the care cards have no button
        $words[$one] = ['button' => $button, 'tag' => $site['tags'][$type] ?? null, 'path' => ltrim(site('paths')[$type][$one], '/')];
    }
    $data = [
        'words' => $words,
        'emptyTitle' => in_array($type, OPENINGS, true) ? t("form.{$type}Name") : t('form.previewTitle'),
        'emptyExcerpt' => t('form.previewExcerpt'),
        'host' => preg_replace('~^https?://~', '', (string) site('siteUrl')),
        'slug' => $existing['slug'] ?? '',
    ];
    $tag = $type === 'internships' ? 'ad-pc-tag ad-pc-tag--light' : 'ad-pc-tag';
    return '<aside class="ad-form-side" aria-label="' . h(t('form.preview')) . '"><div class="ad-preview" data-preview="' . h(script_json($data)) . '">'
        . '<div class="ad-preview-head"><h2 class="ad-panel-title">' . h(t('form.preview')) . '</h2><span class="ad-lang-tag" data-p="lang">' . strtoupper($lang) . '</span></div>'
        . '<p class="ad-preview-label">' . h(t('form.previewCard')) . '</p>'
        . "<div class=\"ad-preview-card\" inert><article class=\"ad-pc-card\" lang=\"$lang\" data-p=\"card\"><div class=\"ad-pc-media\">"
        . '<img src="' . h($existing ? image_url($existing['image']) : '') . '" alt="" class="ad-pc-image ad-preview-img" data-p="image"' . ($existing ? '' : ' hidden') . '>'
        . '<div class="ad-preview-noimg" data-p="noimage"' . ($existing ? ' hidden' : '') . '>' . icon('image', 28) . '</div>'
        . "<span class=\"$tag\" data-p=\"tag\" hidden></span></div>"
        . '<div class="ad-pc-body"><div class="ad-pc-text"><h3 class="ad-pc-title" data-p="title"></h3><p class="ad-pc-meta" data-p="meta" hidden></p><p class="ad-pc-excerpt" data-p="excerpt"></p></div>'
        . '<span class="ad-pc-button" data-p="button" hidden></span></div></article></div>'
        . '<p class="ad-preview-label">' . h(t('form.previewGoogle')) . '</p>'
        . "<div class=\"ad-serp\" lang=\"$lang\" data-p=\"serp\"><div class=\"ad-serp-site\"><span class=\"ad-serp-favicon\" aria-hidden=\"true\">S</span><span><span class=\"ad-serp-name\">" . h(site('name')) . '</span><span class="ad-serp-url" data-p="url"></span></span></div>'
        . '<p class="ad-serp-title" data-p="serpTitle"></p><p class="ad-serp-text" data-p="serpText"></p></div>'
        . '</div></aside>';
}

/** Labels, hints and icons of the editor's buttons for admin.js. */
function rich_attributes(): string
{
    $tools = [];
    foreach (['heading' => 'heading', 'list' => 'list', 'mark' => 'highlight'] as $tool => $icon) {
        $tools[$tool] = [t("form.format_$tool"), t("form.format_{$tool}_hint"), icon($icon)];
    }
    return 'data-rich="' . h(script_json(['label' => t('form.formatting'), 'tools' => $tools])) . '"';
}
