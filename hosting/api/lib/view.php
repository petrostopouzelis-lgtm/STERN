<?php
/** Words and page parts of the admin. The look is admin.css, shared with the Node admin. */
declare(strict_types=1);

require_once __DIR__ . '/auth.php';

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
        'careForm' => [
            'new' => 'Neue Leistung',
            'newSub' => 'Erscheint sofort auf der Leistungen-Seite, auf Deutsch und Englisch.',
            'sub' => 'Die Karten der Leistungen-Seite, je mit eigener Seite.',
            'icon' => 'Symbol',
            'iconHint' => 'Auf der Karte der Leistungen-Seite.',
            'position' => 'Position',
            'positionHint' => 'Reihenfolge der Karten, kleinste Zahl zuerst.',
            'homeNote' => 'Die Startseite zeigt immer die sechs ursprünglichen Leistungen. Ist eine versteckt oder gelöscht, führt ihr Symbol zur Leistungen-Seite.',
            'empty' => 'Noch keine Leistungen.',
        ],
        'mocks' => [
            'note' => 'Beispiele aus dem Design sind noch online. Vor dem Livegang löschen.',
            'button' => 'Alle Beispiele löschen',
            'confirm' => 'Alle Beispiele dieser Liste löschen? Das lässt sich nicht rückgängig machen.',
        ],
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
        'careForm' => [
            'new' => 'New service',
            'newSub' => 'Goes live on the services page straight away, in German and English.',
            'sub' => 'The cards on the services page, each with its own page.',
            'icon' => 'Icon',
            'iconHint' => 'On the card on the services page.',
            'position' => 'Position',
            'positionHint' => 'Order of the cards, lowest number first.',
            'homeNote' => 'The home page always shows the six original services. If one is hidden or deleted, its icon leads to the services page.',
            'empty' => 'No services yet.',
        ],
        'mocks' => [
            'note' => 'Samples from the design are still live. Delete them before launch.',
            'button' => 'Delete all samples',
            'confirm' => 'Delete all samples in this list? This can\'t be undone.',
        ],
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

/** Text by its path in the dictionary, with {placeholders} filled in: t('notice.deleted', ['title' => …]) */
function t(string $path, array $values = []): string
{
    static $text = null;
    $text ??= array_replace_recursive(
        json_decode((string) file_get_contents(__DIR__ . '/dictionary.json'), true, 64, JSON_THROW_ON_ERROR)[admin_lang()],
        EXTRA_TEXT[admin_lang()]
    );
    $value = $text;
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
    'news' => '<path d="M4.5 5.5h11v14h-9a2 2 0 0 1-2-2v-12Zm11 4h4v8a2 2 0 0 1-2 2M7.5 9h5M7.5 12.5h5M7.5 16h3"/>',
    'jobs' => '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M8.5 7.5v-2a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v2M3.5 13h17"/>',
    'care' => '<path d="M12 19.5s-7.5-4.4-7.5-10A4 4 0 0 1 12 7a4 4 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10Z"/>',
    'edit' => '<path d="M14.5 5.5l4 4M4.5 19.5l1-4.5L15.8 4.7a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L9 18.5l-4.5 1Z"/>',
    'lock' => '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    'external' => '<path d="M14 4.5h5.5V10M19.5 4.5l-8.5 8.5M17.5 14v4.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1H10"/>',
    'trash' => '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10.5 10.5v6M13.5 10.5v6"/>',
    'plus' => '<path d="M12 5v14M5 12h14"/>',
    'check' => '<path d="M5 12.5 9.5 17 19 7.5"/>',
    'logout' => '<path d="M9.5 19.5h-4a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1h4M15.5 16l4-4-4-4M19.5 12H9"/>',
    'menu' => '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'back' => '<path d="m14.5 6-6 6 6 6"/>',
    'eye' => '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="3"/>',
    'eyeOff' => '<path d="m3.5 3.5 17 17M10.5 6.2c.5-.1 1-.2 1.5-.2 6 0 9.5 6 9.5 6a16 16 0 0 1-2.9 3.5M6.7 6.7C4 8.4 2.5 12 2.5 12s3.5 6 9.5 6c1.9 0 3.5-.6 4.9-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    'alert' => '<path d="M12 4.5 20.5 19.5h-17L12 4.5ZM12 10v4M12 16.8v.2"/>',
    'globe' => '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5Z"/>',
];

function icon(string $name, int $size = 16, string $class = ''): string
{
    return "<svg class=\"ad-icon $class\" width=\"$size\" height=\"$size\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" . ICONS[$name] . '</svg>';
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

/** A message for the next page, after a redirect. */
function flash(string $text): void
{
    $_SESSION['flash'] = $text;
}

/** $tone: "ok" or "danger" */
function notice(string $text, string $tone = 'ok'): string
{
    [$role, $icon] = $tone === 'ok' ? ['status', 'check'] : ['alert', 'alert'];
    return "<div class=\"ad-notice ad-notice--$tone\" role=\"$role\">" . icon($icon, 18) . '<p>' . h($text) . '</p></div>';
}

function lang_switch(): string
{
    $buttons = '';
    foreach (['de' => 'Deutsch', 'en' => 'English'] as $lang => $name) {
        $pressed = admin_lang() === $lang ? 'true' : 'false';
        $buttons .= "<button type=\"submit\" name=\"lang\" value=\"$lang\" lang=\"$lang\" title=\"$name\" aria-pressed=\"$pressed\">" . strtoupper($lang) . '</button>';
    }
    return '<form method="post" action="/admin/session.php" class="ad-segmented" aria-label="' . h(t('nav.language')) . '">' . csrf_field() . $buttons . '</form>';
}

/* ---------- form fields ---------- */

/**
 * A labelled field with hint and error, as Field.js of the Node admin.
 *   $control  gets the id, name and aria attributes, returns the input
 *   $options  hint, error (a code of the dictionary's errors), optional
 */
function field(string $name, string $label, callable $control, array $options = []): string
{
    $hint = $options['hint'] ?? null;
    $error = $options['error'] ?? null;
    $described = trim(($hint ? "$name-hint " : '') . ($error ? "$name-error" : ''));
    $attributes = "id=\"$name\" name=\"$name\"" . ($described ? " aria-describedby=\"$described\"" : '') . ($error ? ' aria-invalid="true"' : '');

    return '<div class="ad-field"><div class="ad-field-label"><label for="' . $name . '">' . h($label) . '</label>'
        . (!empty($options['optional']) ? '<span class="ad-optional">' . h(t('form.optional')) . '</span>' : '') . '</div>'
        . ($hint ? "<p id=\"$name-hint\" class=\"ad-hint\">" . h($hint) . '</p>' : '')
        . $control($attributes)
        . ($error ? "<p id=\"$name-error\" class=\"ad-error\">" . h(t("errors.$error")) . '</p>' : '')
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

function page_start(string $title): void
{
    $lang = admin_lang();
    echo "<!DOCTYPE html>\n<html lang=\"$lang\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex\">"
        . '<title>' . h("$title | " . t('product')) . '</title><link rel="icon" href="/favicon.ico">'
        . '<link rel="stylesheet" href="' . asset('fonts.css') . '"><link rel="stylesheet" href="' . asset('admin.css') . '"><link rel="stylesheet" href="' . asset('php.css') . '">'
        . '<script type="module" src="' . asset('admin.js') . "\"></script></head>\n<body class=\"admin\">";
}

/** Start of a page of the logged-in admin: the sidebar and the open sheet. $current: the sidebar's active link */
function panel_start(string $title, string $current): void
{
    page_start($title);
    $town = h(site('town'));
    $link = fn (string $id, string $address, string $icon, string $label): string => "<li><a href=\"$address\" class=\"ad-nav-link\"" . ($id === $current ? ' aria-current="page"' : '') . '>' . icon($icon, 18) . h($label) . '</a></li>';

    echo '<div class="ad-shell"><div class="ad-mobilebar"><button type="button" class="ad-iconbutton" data-menu aria-expanded="false" aria-controls="ad-sidebar">'
        . icon_label('menu', t('nav.menu'), 20) . "</button><span class=\"ad-mobilebar-title\">$town</span></div>"
        . '<aside id="ad-sidebar" class="ad-sidebar"><a href="/admin/" class="ad-brand"><img src="' . h(site('monogram')) . '" alt="" width="36">'
        . "<span class=\"ad-brand-text\"><span class=\"ad-brand-name\">$town</span><span class=\"ad-brand-scope\">" . h(t('product')) . '</span></span></a>'
        . '<nav aria-label="' . h(t('nav.label')) . '" class="ad-nav"><ul class="ad-nav-list">'
        . implode('', array_map(fn (string $type): string => $link($type, "/admin/?type=$type", $type, t("nav.$type")), ['news', 'jobs', 'care']))
        . $link('password', '/admin/password.php', 'lock', t('password.title'))
        . '</ul><a href="/" target="_blank" rel="noreferrer" class="ad-nav-link ad-nav-link--quiet">' . icon('globe', 18) . h(t('nav.website')) . icon('external', 14, 'ad-nav-trail') . '</a></nav>'
        . '<div class="ad-sidebar-foot"><div class="ad-sidebar-row"><span class="ad-muted">' . h(t('nav.language')) . '</span>' . lang_switch() . '</div>'
        . '<form method="post" action="/admin/session.php" class="ad-sidebar-row">' . csrf_field() . '<span class="ad-muted">' . h(t('nav.logout')) . '</span>'
        . '<button type="submit" name="logout" value="1" class="ad-iconbutton" title="' . h(t('nav.logout')) . '">' . icon_label('logout', t('nav.logout'), 18) . '</button></form></div></aside>'
        . '<main class="ad-sheet">';

    if (isset($_SESSION['flash'])) {
        echo notice($_SESSION['flash']);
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

/** Start of the small centred page of the login and the installer. */
function card_start(string $title, string $sub): void
{
    page_start($title);
    echo '<main class="ad-login"><div class="ad-login-card"><img src="' . h(site('logo')) . '" alt="' . h(site('name')) . '" class="ad-login-mark">'
        . '<div><h1 class="ad-title">' . h($title) . '</h1><p class="ad-sub">' . h($sub) . '</p></div>';
}

function card_end(): void
{
    echo '</div><div class="ad-login-foot"><a href="/" class="ad-link">' . icon('back') . h(t('login.back')) . '</a>' . lang_switch() . '</div></main></body></html>';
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
