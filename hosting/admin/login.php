<?php
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';

open_admin();
if (current_user()) {
    redirect('/admin/');
}

$username = posted('username');
$error = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $result = try_login($username, posted_password('password'));
    if (is_array($result)) {
        start_login($result);
        redirect('/admin/');
    }
    $error = $result;
    http_response_code($error === 'locked' ? 429 : 401);
}

card_start(t('login.title'), t('login.sub'));
echo '<form method="post" class="ad-login-form">' . csrf_field()
    . ($error ? notice($error === 'locked' ? t('locked') : t('login.error'), 'danger') : '')
    . text_input('username', t('login.username'), $username, ['attributes' => 'autocomplete="username" required autofocus'])
    . text_input('password', t('login.password'), '', ['type' => 'password', 'attributes' => 'autocomplete="current-password" required'])
    . '<button type="submit" class="ad-button ad-button--block">' . h(t('login.submit')) . '</button></form>';
card_end();
