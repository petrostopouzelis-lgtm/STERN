<?php
/** The login, as login/page.node.js and LoginForm.js of the Node admin. */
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

// the eye beside the password: admin.js shows and hides it
$reveal = h(script_json(['show' => [t('login.show'), icon('eye', 18)], 'hide' => [t('login.hide'), icon('eyeOff', 18)]]));
$password = '<div class="ad-field"><div class="ad-field-label"><label for="password">' . h(t('login.password')) . '</label></div><div class="ad-affix">'
    . '<input id="password" name="password" type="password" autocomplete="current-password" required>'
    . '<button type="button" class="ad-iconbutton ad-affix-button" aria-pressed="false" aria-controls="password" title="' . h(t('login.show')) . "\" data-reveal=\"$reveal\">" . icon_label('eye', t('login.show'), 18) . '</button></div></div>';

card_start(t('login.title'), t('login.sub'));
echo '<form method="post" class="ad-login-form">' . csrf_field()
    . ($error ? notice($error === 'locked' ? t('locked') : t('login.error'), 'danger') : '')
    . text_input('username', t('login.username'), $username, ['attributes' => 'autocomplete="username" required autofocus'])
    . $password
    . '<button type="submit" class="ad-button ad-button--block" data-working="' . h(t('login.working')) . '">' . h(t('login.submit')) . '</button></form>';
card_end();
