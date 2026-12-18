<?php
/** /sitemap.xml: the build's pages plus the visible posts, jobs, internships and care services from the database. */
declare(strict_types=1);

require __DIR__ . '/lib/items.php';

header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: no-cache');

$entries = '';
try {
    foreach (TYPES as $type) {
        if ($type === 'care' && !service_pages_open()) {
            continue;
        }
        $paths = site('paths')[$type];
        foreach (list_items($type) as $row) {
            $links = '';
            $url = [];
            foreach (['de', 'en'] as $lang) {
                $url[$lang] = h(site('siteUrl') . "$paths[$lang]/{$row['slug']}");
                $links .= "<xhtml:link rel=\"alternate\" hreflang=\"$lang\" href=\"$url[$lang]\" />\n";
            }
            $modified = $row['item_date'] ? "<lastmod>{$row['item_date']}</lastmod>\n" : '';
            $priority = $type === 'care' ? '0.7' : '0.6';
            foreach ($url as $address) {
                $entries .= "<url>\n<loc>$address</loc>\n$links$modified<priority>$priority</priority>\n</url>\n";
            }
        }
    }
} catch (Throwable $error) {
    error_log('api/sitemap.php: ' . $error->getMessage()); // the pages alone are still a valid sitemap
    $entries = '';
}

echo str_replace('</urlset>', $entries . '</urlset>', (string) file_get_contents(__DIR__ . '/templates/sitemap.xml'));
