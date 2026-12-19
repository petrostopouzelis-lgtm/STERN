<?php
/** Words and page parts of the admin. The look is admin.css, shared with the Node admin. */
declare(strict_types=1);

require_once __DIR__ . '/auth.php';
require_once __DIR__ . '/items.php';
/** Texts only this admin has; the rest is the Node admin's (dictionary.json, from app/admin/_lib/dictionary.js). */
const EXTRA_TEXT = [
    'de' => [
        'password' => [
            'title' => 'Passwort ändern',
            'current' => 'Aktuelles Passwort',
            'new' => 'Neues Passwort',
            'again' => 'Neues Passwort wiederholen',
            'hint' => 'Mindestens 12 Zeichen.',
            'saved' => 'Das Passwort ist geändert.',
        ],
        'mocks' => [
            'note' => 'Beispiele aus dem Design sind noch online. Vor dem Livegang löschen.',
            'button' => 'Alle Beispiele löschen',
            'confirm' => 'Alle Beispiele dieser Liste löschen? Das lässt sich nicht rückgängig machen.',
        ],
        // the Node admin dropped this text with its "delete all mockups" button (December 2026)
        'notice' => ['deletedMocks' => '{n} Beispiele wurden gelöscht.'],
        'locked' => 'Zu viele Versuche. Bitte in 15 Minuten noch einmal versuchen.',
        'errors' => [
            'imageFailed' => 'Das Bild konnte nicht gespeichert werden. Bitte noch einmal versuchen.',
            'imageAgain' => 'Bitte das Bild noch einmal auswählen.',
            'tooLong' => 'Der Text ist zu lang.',
            'passwordShort' => 'Das Passwort braucht mindestens 12 Zeichen.',
            'passwordDifferent' => 'Die beiden neuen Passwörter sind nicht gleich.',
            'passwordWrong' => 'Das aktuelle Passwort stimmt nicht.',
        ],
    ],
    'en' => [
        'password' => [
            'title' => 'Change password',
            'current' => 'Current password',
            'new' => 'New password',
            'again' => 'Repeat new password',
            'hint' => 'At least 12 characters.',
            'saved' => 'The password has been changed.',
        ],
        'mocks' => [
            'note' => 'Samples from the design are still live. Delete them before launch.',
            'button' => 'Delete all samples',
            'confirm' => 'Delete all samples in this list? This can\'t be undone.',
        ],
        'notice' => ['deletedMocks' => '{n} samples were deleted.'],
        'locked' => 'Too many attempts. Please try again in 15 minutes.',
        'errors' => [
            'imageFailed' => 'The image could not be saved. Please try again.',
            'imageAgain' => 'Please choose the image again.',
            'tooLong' => 'The text is too long.',
            'passwordShort' => 'The password needs at least 12 characters.',
            'passwordDifferent' => 'The two new passwords are not the same.',
            'passwordWrong' => 'The current password is wrong.',
        ],
    ],
];

function admin_lang(): string
{
    return ($_COOKIE['stern_admin_lang'] ?? '') === 'en' ? 'en' : 'de';
}

/** All the admin's words in its language: the Node admin's dictionary and EXTRA_TEXT. */
function admin_text(): array
{
    static $text = null;
    return $text ??= array_replace_recursive(
        json_decode((string) file_get_contents(__DIR__ . '/dictionary.json'), true, 64, JSON_THROW_ON_ERROR)[admin_lang()],
        EXTRA_TEXT[admin_lang()]
    );
}

/** One group of words, e.g. t_group('errors'), for admin.js. */
function t_group(string $name): array
{
    $group = admin_text()[$name] ?? [];
    return array_filter($group, 'is_string');
}

/** Text by its path in the dictionary, with {placeholders} filled in: t('notice.deleted', ['title' => …]) */
function t(string $path, array $values = []): string
{
    $value = admin_text();
    foreach (explode('.', $path) as $key) {
        $value = is_array($value) ? ($value[$key] ?? null) : null;
    }
    $marks = [];
    foreach ($values as $key => $replacement) {
        $marks['{' . $key . '}'] = (string) $replacement;
    }
    return strtr(is_string($value) ? $value : $path, $marks);
}

/** Outline icons, as app/admin/_components/Icon.js. */
const ICONS = [
    'overview' => '<rect x="3.5" y="3.5" width="7" height="9" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="15.5" width="7" height="5" rx="1.5"/>',
    'news' => '<path d="M4.5 5.5h11v14h-9a2 2 0 0 1-2-2v-12Zm11 4h4v8a2 2 0 0 1-2 2M7.5 9h5M7.5 12.5h5M7.5 16h3"/>',
    'jobs' => '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M8.5 7.5v-2a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v2M3.5 13h17"/>',
    'internships' => '<path d="M12 5 2.5 9.5 12 14l9.5-4.5L12 5ZM6.5 11.5V16c0 1 2.5 2.5 5.5 2.5s5.5-1.5 5.5-2.5v-4.5M21.5 9.5V15"/>',
    'care' => '<path d="M12 19.5s-7.5-4.4-7.5-10A4 4 0 0 1 12 7a4 4 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10Z"/>',
    'edit' => '<path d="M14.5 5.5l4 4M4.5 19.5l1-4.5L15.8 4.7a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L9 18.5l-4.5 1Z"/>',
    'heading' => '<path d="M6 5v14M14 5v14M6 12h8M17.5 10.5 19.5 9v10"/>',
    'list' => '<path d="M9.5 7h10M9.5 12h10M9.5 17h10M5 7h.01M5 12h.01M5 17h.01"/>',
    'highlight' => '<path d="m9 14.5 6.5-6.5a2.1 2.1 0 0 1 3 3L12 17.5M9 14.5l3 3M9 14.5 7 20h4.5l.5-2.5M4 20h16"/>',
    'lock' => '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    'external' => '<path d="M14 4.5h5.5V10M19.5 4.5l-8.5 8.5M17.5 14v4.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1H10"/>',
    'trash' => '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10.5 10.5v6M13.5 10.5v6"/>',
    'plus' => '<path d="M12 5v14M5 12h14"/>',
    'check' => '<path d="M5 12.5 9.5 17 19 7.5"/>',
    'circle' => '<circle cx="12" cy="12" r="7.5"/>',
    'image' => '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m20.5 15.5-5-5-8.5 8"/>',
    'logout' => '<path d="M9.5 19.5h-4a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1h4M15.5 16l4-4-4-4M19.5 12H9"/>',
    'menu' => '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'close' => '<path d="m6 6 12 12M18 6 6 18"/>',
    'search' => '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.5-4.5"/>',
    'back' => '<path d="m14.5 6-6 6 6 6"/>',
    'eye' => '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="3"/>',
    'eyeOff' => '<path d="m3.5 3.5 17 17M10.5 6.2c.5-.1 1-.2 1.5-.2 6 0 9.5 6 9.5 6a16 16 0 0 1-2.9 3.5M6.7 6.7C4 8.4 2.5 12 2.5 12s3.5 6 9.5 6c1.9 0 3.5-.6 4.9-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    'alert' => '<path d="M12 4.5 20.5 19.5h-17L12 4.5ZM12 10v4M12 16.8v.2"/>',
    'globe' => '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5Z"/>',
];

function icon(string $name, int $size = 16, string $class = ''): string
{
    return "<svg class=\"ad-icon $class\" width=\"$size\" height=\"$size\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\">" . ICONS[$name] . '</svg>';
}

/** Square icon button's inside: the icon, and its meaning for screen readers. */
function icon_label(string $icon, string $label, int $size = 16): string
{
    return icon($icon, $size) . '<span class="ad-sr">' . h($label) . '</span>';
}

function csrf_field(): string
{
    return '<input type="hidden" name="csrf" value="' . h($_SESSION['csrf']) . '">';
}

/** A message for the next page, after a redirect. $view: the address of what was saved on the website, for the "View" link. */
function flash(string $text, ?string $view = null): void
{
    $_SESSION['flash'] = ['text' => $text, 'view' => $view];
}

/**
 * $tone: "ok" or "danger". As Notice.js of the Node admin: after an action ("ok"),
 * a "View" link to the website ($view) and a close button, a link to the page itself.
 */
function notice(string $text, string $tone = 'ok', ?string $view = null): string
{
    [$role, $icon] = $tone === 'ok' ? ['status', 'check'] : ['alert', 'alert'];
    $html = "<div class=\"ad-notice ad-notice--$tone\" role=\"$role\">" . icon($icon, 18) . '<p>' . h($text) . '</p>';
    if ($view !== null) {
        $html .= '<a href="' . h($view) . '" target="_blank" rel="noreferrer" class="ad-notice-link">' . h(t('notice.view')) . icon('external', 14) . '</a>';
    }
    if ($tone === 'ok') {
        $here = strtok($_SERVER['REQUEST_URI'] ?? '/admin/', '#');
        $html .= '<a href="' . h($here) . '" class="ad-iconbutton ad-notice-close" data-dismiss>' . icon_label('close', t('notice.dismiss')) . '</a>';
    }
    return $html . '</div>';
}

/** DE | EN for the admin's own texts (a cookie), as LangSwitch.js. */
function lang_switch(): string
{
    $buttons = '';
    foreach (['de' => 'Deutsch', 'en' => 'English'] as $lang => $name) {
        $pressed = admin_lang() === $lang ? 'true' : 'false';
        $buttons .= "<button type=\"submit\" name=\"lang\" value=\"$lang\" lang=\"$lang\" title=\"$name\" aria-pressed=\"$pressed\"><span aria-hidden=\"true\">" . strtoupper($lang) . "</span><span class=\"ad-sr\">$name</span></button>";
    }
    return '<form method="post" action="/admin/session.php" class="ad-segmented" aria-label="' . h(t('nav.language')) . '">' . csrf_field() . $buttons . '</form>';
}

/* ---------- form fields ---------- */

/**
 * A labelled field with hint and error, as Field.js of the Node admin.
 *   $control  gets the id, name and aria attributes, returns the input
 *   $options  hint, error (a code of the dictionary's errors), optional,
 *             counter (the text's length: "123 / 160 characters" under a summary)
 */
function field(string $name, string $label, callable $control, array $options = []): string
{
    $hint = $options['hint'] ?? null;
    $error = $options['error'] ?? null;
    $counter = $options['counter'] ?? null;
    $described = trim(($hint ? "$name-hint " : '') . ($error ? "$name-error" : ''));
    $attributes = "id=\"$name\" name=\"$name\"" . ($described ? " aria-describedby=\"$described\"" : '') . ($error ? ' aria-invalid="true"' : '');

    // the error, or an empty place for it, and the counter: admin.js changes both while typing
    $foot = '';
    if ($error !== null || $counter !== null) {
        $foot = '<div class="ad-field-foot">' . ($error ? "<p id=\"$name-error\" class=\"ad-error\">" . h(t("errors.$error")) . '</p>' : '<span></span>')
            . ($counter !== null ? '<span class="ad-counter' . ($counter > 160 ? ' is-over' : '') . '" data-counter="' . h(t('form.chars')) . '">' . h(str_replace('{n}', (string) $counter, t('form.chars'))) . '</span>' : '')
            . '</div>';
    }

    return '<div class="ad-field"><div class="ad-field-label"><label for="' . $name . '">' . h($label) . '</label>'
        . (!empty($options['optional']) ? '<span class="ad-optional">' . h(t('form.optional')) . '</span>' : '') . '</div>'
        . ($hint ? "<p id=\"$name-hint\" class=\"ad-hint\">" . h($hint) . '</p>' : '')
        . $control($attributes)
        . $foot
        . '</div>';
}

/** $options: as field(), and type and attributes (trusted HTML, never user text) */
function text_input(string $name, string $label, string $value = '', array $options = []): string
{
    $type = $options['type'] ?? 'text';
    $extra = $options['attributes'] ?? '';
    return field($name, $label, fn (string $attributes): string => "<input type=\"$type\" $attributes value=\"" . h($value) . "\" $extra>", $options);
}

/** $options: as field(), and rows and attributes (trusted HTML, never user text) */
function text_area(string $name, string $label, string $value = '', array $options = []): string
{
    $rows = $options['rows'] ?? 3;
    $extra = $options['attributes'] ?? '';
    // the line break after the tag is not part of the text; without it a first empty line would be lost
    return field($name, $label, fn (string $attributes): string => "<textarea $attributes rows=\"$rows\" $extra>\n" . h($value) . '</textarea>', $options);
}

/* ---------- pages ---------- */

/** Address of a file in admin/assets with its version, so a new build is not read from the browser's cache. */
function asset(string $name): string
{
    return "/admin/assets/$name?v=" . (int) @filemtime(API_DIR . "/../admin/assets/$name");
}

/** $title: the page's own part of the tab title, which ends in "| Admin | STERN" as in the Node admin */
function page_start(string $title): void
{
    $lang = admin_lang();
    echo "<!DOCTYPE html>\n<html lang=\"$lang\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex\">"
        . '<title>' . h("$title | Admin | STERN") . '</title><link rel="icon" href="/favicon.ico">'
        . '<link rel="stylesheet" href="' . asset('fonts.css') . '"><link rel="stylesheet" href="' . asset('tokens.css') . '"><link rel="stylesheet" href="' . asset('admin.css') . '">'
        . '<link rel="stylesheet" href="' . asset('preview.css') . '"><link rel="stylesheet" href="' . asset('php.css') . '">'
        . '<script type="module" src="' . asset('admin.js') . "\"></script></head>\n<body class=\"admin\">";
}

/**
 * Start of a page of the logged-in admin, as (panel)/layout.js and Sidebar.js: the phone bar, the
 * sidebar and the open sheet. $current: the sidebar's active link (overview, a type, password)
 */
function panel_start(string $title, string $current): void
{
    page_start($title);
    $link = fn (string $id, string $address, string $icon, string $label): string => "<li><a href=\"$address\" class=\"ad-nav-link\"" . ($id === $current ? ' aria-current="page"' : '') . '>' . icon($icon, 18) . h($label) . '</a></li>';
    // the phone menu's button: admin.js swaps icon and words when it opens
    $menu = h(script_json(['menu' => [t('nav.menu'), icon('menu', 20)], 'close' => [t('nav.close'), icon('close', 20)]]));

    echo '<div class="ad-shell"><div class="ad-mobilebar"><button type="button" class="ad-iconbutton" data-menu="' . $menu . '" aria-expanded="false" aria-controls="ad-sidebar">'
        . icon_label('menu', t('nav.menu'), 20) . '</button><span class="ad-mobilebar-title">' . h('STERN · ' . t('product')) . '</span></div>'
        . '<aside id="ad-sidebar" class="ad-sidebar"><a href="/admin/" class="ad-brand"><img src="' . h(site('monogram')) . '" alt="" width="36" height="32">'
        . '<span class="ad-brand-text"><span class="ad-brand-name">STERN</span><span class="ad-brand-scope">' . h(t('product')) . '</span></span></a>'
        . '<nav aria-label="' . h(t('nav.label')) . '" class="ad-nav"><ul class="ad-nav-list">'
        . $link('overview', '/admin/', 'overview', t('nav.overview'))
        . implode('', array_map(fn (string $type): string => $link($type, "/admin/?type=$type", $type, t("nav.$type")), TYPES))
        . $link('password', '/admin/password.php', 'lock', t('password.title'))
        . '</ul><a href="/" target="_blank" rel="noreferrer" class="ad-nav-link ad-nav-link--quiet">' . icon('globe', 18) . h(t('nav.website')) . icon('external', 14, 'ad-nav-trail') . '</a></nav>'
        . '<div class="ad-sidebar-foot"><div class="ad-sidebar-row"><span class="ad-muted">' . h(t('nav.language')) . '</span>' . lang_switch() . '</div>'
        . '<form method="post" action="/admin/session.php" class="ad-sidebar-row">' . csrf_field()
        . '<span class="ad-account"><span class="ad-avatar" aria-hidden="true">A</span>' . h(t('nav.account')) . '</span>'
        . '<button type="submit" name="logout" value="1" class="ad-iconbutton" title="' . h(t('nav.logout')) . '">' . icon_label('logout', t('nav.logout'), 18) . '</button></form></div></aside>'
        . '<main class="ad-sheet">';

    if (isset($_SESSION['flash'])) {
        $flash = is_array($_SESSION['flash']) ? $_SESSION['flash'] : ['text' => (string) $_SESSION['flash'], 'view' => null];
        echo notice($flash['text'], 'ok', $flash['view'] ?? null);
        unset($_SESSION['flash']);
    }
}

/** Title row. $actions: HTML of the buttons on the right; $back: [address, label] */
function page_head(string $title, string $sub = '', string $actions = '', ?array $back = null): void
{
    echo '<header class="ad-head"><div class="ad-head-text">'
        . ($back ? '<a href="' . h($back[0]) . '" class="ad-back">' . icon('back') . h($back[1]) . '</a>' : '')
        . '<h1 class="ad-title">' . h($title) . '</h1>' . ($sub !== '' ? '<p class="ad-sub">' . h($sub) . '</p>' : '') . '</div>'
        . ($actions !== '' ? "<div class=\"ad-head-actions\">$actions</div>" : '') . '</header>';
}

function panel_end(): void
{
    echo '</main></div></body></html>';
}

/** Start of the small centred page of the login, the installer and the 404 page, as login/page.node.js. */
function card_start(string $title, string $sub): void
{
    page_start($title);
    echo '<main class="ad-login"><div class="ad-login-card"><img src="' . h(site('logo')) . '" alt="' . h(site('name')) . '" width="220" height="75" class="ad-login-logo">'
        . '<div><h1 class="ad-title">' . h($title) . '</h1><p class="ad-sub">' . h($sub) . '</p></div>';
}

/** $language: the DE | EN switch in the foot (the 404 page of the Node admin has none) */
function card_end(bool $language = true): void
{
    echo '</div><div class="ad-login-foot"><a href="/" class="ad-link">' . icon('back') . h(t('login.back')) . '</a>' . ($language ? lang_switch() : '') . '</div></main></body></html>';
}

/** Shown instead of an error, e.g. when the database can't be reached or the setup is not finished. */
function admin_failure(Throwable $error): never
{
    error_log('admin: ' . $error->getMessage() . ' in ' . $error->getFile() . ':' . $error->getLine());
    if (!headers_sent()) {
        http_response_code(500);
    }
    exit('<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>Admin</title><p style="font:16px/1.5 sans-serif;max-width:40em;margin:10vh auto;padding:0 24px">Der Admin ist gerade nicht erreichbar. Einzelheiten stehen im PHP-Fehlerprotokoll des Webspace. Ist die Einrichtung abgeschlossen (api/config.php und /admin/install.php)?<br><br>The admin is not available. The details are in the host\'s PHP error log. Is the setup finished (api/config.php and /admin/install.php)?</p></html>');
}

set_exception_handler('admin_failure');
