<?php
/** Login, session and form protection of the admin. */
declare(strict_types=1);

require_once __DIR__ . '/core.php';

const IDLE_LIMIT = 2 * 3600; // logged out after 2 hours without a click
const SESSION_LIMIT = 10 * 3600; // and after 10 hours in any case
const FAILURE_WINDOW = 15 * 60;
const FAILURES_ALLOWED = 10; // per visitor address within the window
const PASSWORD_MIN = 12;

function is_https(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
}

/** Starts the session, sends the headers every admin page has and checks a sent form. */
function open_admin(): void
{
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex, nofollow');
    header('X-Frame-Options: DENY');
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: same-origin');
    header("Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https: blob: data:; font-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");

    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.gc_maxlifetime', (string) SESSION_LIMIT);
    session_cache_limiter('');
    session_name('stern_admin');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/admin', 'secure' => is_https(), 'httponly' => true, 'samesite' => 'Lax']);
    session_start();
    $_SESSION['csrf'] ??= bin2hex(random_bytes(32));

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        check_post();
    }
}

/** Stops a form that did not come from this admin, or that was too large for the host. */
function check_post(): void
{
    $sent = $_POST['csrf'] ?? '';
    if (is_string($sent) && hash_equals($_SESSION['csrf'], $sent)) {
        return;
    }
    // PHP drops the whole form when it is larger than post_max_size
    $tooLarge = !$_POST && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0;
    http_response_code($tooLarge ? 413 : 403);
    exit($tooLarge
        ? 'Das Bild ist zu groß für diesen Server. / The image is too large for this server.'
        : 'Die Sitzung ist abgelaufen. Bitte gehen Sie zurück und laden Sie die Seite neu. / Your session has expired. Please go back and reload the page.');
}

/** A text field of the sent form, trimmed. */
function posted(string $name): string
{
    return is_string($_POST[$name] ?? null) ? trim($_POST[$name]) : '';
}

/** A password field of the sent form, exactly as typed. */
function posted_password(string $name): string
{
    return is_string($_POST[$name] ?? null) ? $_POST[$name] : '';
}

/** The logged-in user { id, username, password_hash }, or null. */
function current_user(): ?array
{
    $login = $_SESSION['login'] ?? null;
    if (!$login || time() - $login['seen'] > IDLE_LIMIT || time() - $login['since'] > SESSION_LIMIT) {
        unset($_SESSION['login']);
        return null;
    }
    $user = query('SELECT * FROM ' . table('users') . ' WHERE id = ?', [$login['id']])->fetch();
    // a changed password ends every other session of that account
    if (!$user || !hash_equals($login['password'], hash('sha256', $user['password_hash']))) {
        unset($_SESSION['login']);
        return null;
    }
    $_SESSION['login']['seen'] = time();
    return $user;
}

function require_login(): array
{
    return current_user() ?? redirect('/admin/login.php');
}

/** Marks the session as logged in, under a new session id. */
function start_login(array $user): void
{
    session_regenerate_id(true);
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
    $_SESSION['login'] = ['id' => $user['id'], 'since' => time(), 'seen' => time(), 'password' => hash('sha256', $user['password_hash'])];
}

/** Checks a login: the user, or an error code ("error" wrong, "locked" too many tries). */
function try_login(string $username, string $password): array|string
{
    $visitor = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . setting('db_password'));
    $failures = table('login_failures');
    query("DELETE FROM $failures WHERE failed_at < ?", [time() - 86400]);
    $recent = query("SELECT COUNT(*) FROM $failures WHERE ip_hash = ? AND failed_at > ?", [$visitor, time() - FAILURE_WINDOW])->fetchColumn();
    if ($recent >= FAILURES_ALLOWED) {
        return 'locked';
    }

    $user = query('SELECT * FROM ' . table('users') . ' WHERE username = ?', [$username])->fetch();
    // an unknown name takes as long as a wrong password
    $hash = $user ? $user['password_hash'] : password_hash('-', PASSWORD_DEFAULT);
    if (!password_verify($password, $hash) || !$user) {
        query("INSERT INTO $failures (ip_hash, failed_at) VALUES (?, ?)", [$visitor, time()]);
        return 'error';
    }
    query("DELETE FROM $failures WHERE ip_hash = ?", [$visitor]);
    return $user;
}

/** Error code for a new password typed twice, or null. */
function password_error(string $password, string $again): ?string
{
    if (mb_strlen($password) < PASSWORD_MIN) {
        return 'passwordShort';
    }
    return $password === $again ? null : 'passwordDifferent';
}

function redirect(string $path): never
{
    header("Location: $path", true, 303);
    exit;
}
