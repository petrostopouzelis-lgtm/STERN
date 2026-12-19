<?php
/**
 * The admin's 404 page, for /admin addresses that don't exist (.htaccess sends
 * them here), as app/admin/not-found.node.js: the login card, in the admin's
 * language, with a link to the overview. Logged in or not.
 */
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';

open_admin();
http_response_code(404);

card_start(t('notFound.title'), t('notFound.sub'));
echo '<a href="/admin/" class="ad-button ad-button--block">' . h(t('notFound.overview')) . '</a>';
card_end(false);
