<?php
/**
 * GET /api/content.php: the visible news posts, jobs, internships and care services, in both
 * languages, for the website (lib/live-content.js).
 *
 *   { "news": [...], "jobs": [...], "internships": [...], "care": [...], "servicePages": false }
 *
 * servicePages: whether the care services have their own pages (service_pages_open()).
 */
declare(strict_types=1);

require __DIR__ . '/lib/items.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if (!in_array($_SERVER['REQUEST_METHOD'], ['GET', 'HEAD'], true)) {
    http_response_code(405);
    header('Allow: GET');
    exit('{"error":"method"}');
}

try {
    $json = json_encode(public_content(), JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
} catch (Throwable $error) {
    error_log('api/content.php: ' . $error->getMessage());
    http_response_code(503);
    header('Cache-Control: no-store');
    exit('{"error":"unavailable"}');
}

// browsers ask every time, but get the content again only when it has changed
$tag = '"' . md5($json) . '"';
header('Cache-Control: no-cache');
header("ETag: $tag");
if (str_contains($_SERVER['HTTP_IF_NONE_MATCH'] ?? '', trim($tag, '"'))) {
    http_response_code(304);
    exit;
}
echo $json;
