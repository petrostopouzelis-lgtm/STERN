<?php
/**
 * Settings of the PHP side (admin and content API).
 *
 * Copy this file to config.php in the same folder ON THE HOST and fill it in.
 * config.php holds the database password: it is in .gitignore, is never part of
 * a build and can't be opened from the web (api/.htaccess).
 */
return [
    // MySQL database, as shown in the hosting panel
    'db_host' => 'localhost',
    'db_port' => 3306,
    'db_name' => '',
    'db_user' => '',
    'db_password' => '',

    // Start of every table name. Use a different one per site (e.g. 'offenbach_')
    // if several sites share a database but should have their own posts.
    'table_prefix' => 'stern_',

    // Needed once, at /admin/install.php, to create the first admin account.
    // Any random text of 20 characters or more; delete it afterwards.
    'setup_key' => '',

    // Only if several sites share the same posts: the folder one site keeps its
    // uploaded images in, and that folder's full address. Empty: this site's /media/.
    'media_dir' => '',
    'media_url' => '',
];
