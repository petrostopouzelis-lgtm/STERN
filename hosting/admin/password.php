<?php
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';

open_admin();
$user = require_login();

$errors = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $new = posted_password('new');
    // counts as a login, so an open session can't be used to guess the password
    $check = try_login($user['username'], posted_password('current'));
    if (!is_array($check)) {
        $errors['current'] = 'passwordWrong';
    } elseif ($code = password_error($new, posted_password('again'))) {
        $errors[$code === 'passwordShort' ? 'new' : 'again'] = $code;
    } else {
        $user['password_hash'] = password_hash($new, PASSWORD_DEFAULT);
        query('UPDATE ' . table('users') . ' SET password_hash = ? WHERE id = ?', [$user['password_hash'], $user['id']]);
        start_login($user);
        flash(t('password.saved'));
        redirect('/admin/password.php');
    }
    http_response_code(422);
}

$input = fn (string $name, string $autocomplete, ?string $hint = null): string => text_input($name, t("password.$name"), '', [
    'type' => 'password',
    'hint' => $hint,
    'error' => $errors[$name] ?? null,
    'attributes' => "autocomplete=\"$autocomplete\" required",
]);

panel_start(t('password.title'), 'password');
page_head(t('password.title'), $user['username']);
echo '<form method="post" class="ad-panel ad-formsec ad-narrow">' . csrf_field()
    . $input('current', 'current-password') . $input('new', 'new-password', t('password.hint')) . $input('again', 'new-password')
    . '<div><button type="submit" class="ad-button">' . h(t('form.save')) . '</button></div></form>';
panel_end();
