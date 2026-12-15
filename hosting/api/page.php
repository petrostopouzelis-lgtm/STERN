<?php
/**
 * Post pages and the 404 page (.htaccess sends their addresses here).
 *
 * A post written in the admin has no page in the build. The build has a template
 * per kind and language instead (lib/post-template.js); this fills in the post's
 * title, description, preview image and structured data, and hands the content to
 * the browser, which draws the post. An address without a visible post gets the
 * 404 page with the right status.
 */
declare(strict_types=1);

require __DIR__ . '/lib/items.php';

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');

$param = fn (string $name): string => is_string($_GET[$name] ?? null) ? $_GET[$name] : '';
$type = $param('type');
$slug = $param('slug');
$lang = $param('lang') === 'en' ? 'en' : 'de';

if (!in_array($type, TYPES, true)) {
    not_found($lang);
}

try {
    $row = find_item($type, $slug);
    if (!$row || $row['hidden']) {
        // the home page always links to the six built-in services
        if ($type === 'care' && in_array($slug, site('careSlugs'), true)) {
            header('Location: ' . site('paths')['care'][$lang], true, 302);
            exit;
        }
        not_found($lang);
    }
    echo post_page($row, $lang);
} catch (Throwable $error) {
    error_log('api/page.php: ' . $error->getMessage());
    http_response_code(503);
    header('Retry-After: 300');
    $text = $lang === 'en' ? 'This page is not available at the moment. Please try again in a few minutes.' : 'Diese Seite ist gerade nicht erreichbar. Bitte versuchen Sie es in ein paar Minuten noch einmal.';
    echo "<!DOCTYPE html><html lang=\"$lang\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width\"><title>503</title><p style=\"font:18px/1.5 sans-serif;max-width:32em;margin:15vh auto;padding:0 24px\">$text</p></html>";
}

function not_found(string $lang): never
{
    http_response_code(404);
    readfile($lang === 'en' ? __DIR__ . '/templates/404-en.html' : __DIR__ . '/../404.html');
    exit;
}

function post_page(array $row, string $lang): string
{
    $title = $row["{$lang}_title"];
    $excerpt = $row["{$lang}_excerpt"];
    $body = $row["{$lang}_body"];
    $image = image_url($row['image']);
    $site = site('siteUrl');

    $marks = [
        "$site/__IMAGE__" => str_starts_with($image, '/') ? $site . $image : $image,
        '/__IMAGE__' => $image,
        '__SLUG__' => $row['slug'],
        '__TITLE__' => $title,
        '__EXCERPT__' => $excerpt,
        '__DESCRIPTION__' => describe($excerpt),
        '__AUTHOR__' => $row['author'],
        '__DATE__' => (string) $row['item_date'],
        '__BODY_HTML__' => rich_text_html($body ?: $excerpt),
    ];

    $html = (string) file_get_contents(__DIR__ . "/templates/{$row['type']}-$lang.html");
    $parts = preg_split('~(<script\b[^>]*>.*?</script>)~s', $html, -1, PREG_SPLIT_DELIM_CAPTURE);
    foreach ($parts as &$part) {
        if (!str_starts_with($part, '<script')) {
            // page: text escaped, except the body, which is HTML already
            $part = strtr($part, ['__BODY_HTML__' => $marks['__BODY_HTML__']] + array_map('h', $marks));
        } elseif (preg_match('~^<script\b[^>]*application/ld\+json~', $part)) {
            $part = structured_data($part, $marks);
        } else {
            // Next.js page data: JSON inside a JavaScript string, so escaped twice
            $twice = fn (string $text): string => substr(script_json(substr(script_json($text), 1, -1)), 1, -1);
            $values = array_map($twice, $marks);
            foreach ($values as $mark => $value) {
                // there, a text starting with $ is a reference, and $$ stands for a real one
                $values += str_starts_with($value, '$') ? ["\\\"$mark" => "\\\"$$value"] : [];
            }
            $part = strtr($part, $values);
        }
    }
    unset($part);

    $content = '<script id="live-content" type="application/json">' . script_json(public_content()) . '</script>';
    return preg_replace_callback('~</head>~', fn () => "$content</head>", implode('', $parts), 1);
}

/** schema.org data with the markers filled in; a post without an author is the company's. */
function structured_data(string $script, array $marks): string
{
    return preg_replace_callback('~(<script\b[^>]*>)(.*)(</script>)~s', function (array $match) use ($marks): string {
        $data = json_decode($match[2], true, 64, JSON_THROW_ON_ERROR);
        array_walk_recursive($data, function (mixed &$value) use ($marks): void {
            $value = is_string($value) ? strtr($value, $marks) : $value;
        });
        if (isset($data['author'], $data['publisher']) && ($data['author']['name'] ?? '') === '') {
            $data['author'] = $data['publisher'];
        }
        return $match[1] . script_json($data) . $match[3];
    }, $script);
}
