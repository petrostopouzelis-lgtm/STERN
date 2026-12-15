<?php
/** The small buttons of the admin's frame: log out and language. */
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';

open_admin();

if (posted('logout') !== '') {
    $_SESSION = [];
    session_destroy();
    redirect('/admin/login.php');
}
if (in_array(posted('lang'), ['de', 'en'], true)) {
    setcookie('stern_admin_lang', posted('lang'), ['expires' => time() + 365 * 86400, 'path' => '/admin', 'secure' => is_https(), 'httponly' => true, 'samesite' => 'Lax']);
}

// back to the admin page the button was on
$from = parse_url($_SERVER['HTTP_REFERER'] ?? '') ?: [];
$inAdmin = preg_match('~^/admin/[a-z]*(\.php)?$~D', $from['path'] ?? '') === 1;
redirect($inAdmin ? $from['path'] . (isset($from['query']) ? "?{$from['query']}" : '') : '/admin/');
