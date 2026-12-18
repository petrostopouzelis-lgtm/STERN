<?php
/** News posts, jobs, internships and care services in the database. */
declare(strict_types=1);

require_once __DIR__ . '/core.php';

const TYPES = ['news', 'jobs', 'internships', 'care'];

/** Both are on the Careers page and share its addresses (/karriere/…). */
const OPENINGS = ['jobs', 'internships'];

/** Columns the admin and the installer write (updated_at and id are the database's). */
const ITEM_COLUMNS = [
    'type', 'slug', 'image', 'hidden', 'mock', 'author', 'item_date',
    'contact_name', 'contact_phone', 'contact_email',
    'de_title', 'de_excerpt', 'de_lead', 'de_body', 'en_title', 'en_excerpt', 'en_lead', 'en_body',
];

/** Rows of one kind as the site lists them: newest first, care services in the order of the build. */
function list_items(string $type, bool $withHidden = false): array
{
    if ($type === 'care') {
        return care_items();
    }
    $visible = $withHidden ? '' : ' AND hidden = 0';
    return query('SELECT * FROM ' . table('items') . " WHERE type = ?$visible ORDER BY item_date DESC, id DESC", [$type])->fetchAll();
}

function find_item(string $type, string $slug): ?array
{
    if ($type === 'care') {
        return array_column(care_items(), null, 'slug')[$slug] ?? null;
    }
    return query('SELECT * FROM ' . table('items') . ' WHERE type = ? AND slug = ?', [$type, $slug])->fetch() ?: null;
}

/** The item at a public address: for a job also among the internships, and the other way round. */
function find_at_address(string $type, string $slug): ?array
{
    foreach (in_array($type, OPENINGS, true) ? OPENINGS : [$type] as $one) {
        if ($row = find_item($one, $slug)) {
            return $row;
        }
    }
    return null;
}

/**
 * The care services, as getCareEntries() in content/care-posts.js: the fixed set
 * of the build, each with its text from the database once it has been edited and
 * the build's start text until then. So a service that is new in the build shows
 * up by itself. Its row has no id, which makes save_item() add it.
 */
function care_items(): array
{
    $rows = array_column(query('SELECT * FROM ' . table('items') . " WHERE type = 'care'")->fetchAll(), null, 'slug');
    return array_map(function (array $item) use ($rows): array {
        $row = $rows[$item['slug']] ?? ['id' => null, 'updated_at' => null] + seed_row('care', $item);
        return ['hidden' => 0] + $row; // always shown: each is a card on the Services page
    }, seed('care'));
}

/**
 * Do the care services have their own pages? A switch in the admin, off to start
 * with (servicePages in config/settings.js). Off: no links to them, and their
 * addresses show the 404 page. The table is missing on a site set up before there were switches.
 */
function service_pages_open(): bool
{
    try {
        return query('SELECT value FROM ' . table('settings') . " WHERE name = 'service_pages'")->fetchColumn() === '1';
    } catch (PDOException $error) {
        if (table_missing($error)) {
            return false;
        }
        throw $error;
    }
}

function save_service_pages(bool $open): void
{
    $save = fn () => query('REPLACE INTO ' . table('settings') . " (name, value) VALUES ('service_pages', ?)", [$open ? '1' : '0']);
    try {
        $save();
    } catch (PDOException $error) {
        if (!table_missing($error)) {
            throw $error;
        }
        create_tables();
        $save();
    }
}

/** The build's start content of one kind, in the item shape of lib/store.js. */
function seed(string $type): array
{
    static $seed = null;
    $seed ??= json_decode((string) file_get_contents(__DIR__ . '/seed.json'), true, 512, JSON_THROW_ON_ERROR);
    return $seed[$type];
}

/** An item of the start content as a row. */
function seed_row(string $type, array $item): array
{
    $row = [
        'type' => $type,
        'slug' => $item['slug'],
        'image' => $item['image'],
        'hidden' => 0,
        'mock' => $type === 'care' || !empty($item['mock']) ? 1 : 0,
        'author' => $item['author'] ?? '',
        'item_date' => $item['date'] ?? null,
        'contact_name' => $item['contact']['name']['de'] ?? '',
        'contact_phone' => $item['contact']['mobile']['label'] ?? '',
        'contact_email' => $item['contact']['email'] ?? '',
    ];
    foreach (['de', 'en'] as $lang) {
        foreach (['title', 'excerpt', 'lead', 'body'] as $field) {
            $row["{$lang}_$field"] = $item[$lang][$field] ?? '';
        }
    }
    return $row;
}

/** Adds a row ($id null) or changes one. $values: column => value, only names from ITEM_COLUMNS. */
function save_item(?int $id, array $values): void
{
    $columns = array_keys($values);
    if (array_diff($columns, ITEM_COLUMNS)) {
        throw new InvalidArgumentException('Unknown column');
    }
    if ($id === null) {
        $marks = implode(', ', array_fill(0, count($columns), '?'));
        query('INSERT INTO ' . table('items') . ' (' . implode(', ', $columns) . ") VALUES ($marks)", array_values($values));
        return;
    }
    $set = implode(', ', array_map(fn ($column) => "$column = ?", $columns));
    query('UPDATE ' . table('items') . " SET $set WHERE id = ?", [...array_values($values), $id]);
}

/** Address of an item's image: uploads can live on another site (media_url in config.php). */
function image_url(string $image): string
{
    $base = rtrim((string) setting('media_url'), '/');
    return $base !== '' && str_starts_with($image, '/media/') ? $base . substr($image, strlen('/media')) : $image;
}

/** "0176 / 311 93750" -> "tel:+4917631193750" */
function phone_link(string $phone): string
{
    $digits = preg_replace('/[^\d+]/', '', $phone);
    return 'tel:' . (str_starts_with($digits, '0') && !str_starts_with($digits, '00') ? '+49' . substr($digits, 1) : $digits);
}

/** A row as the website reads it: the item shape of lib/store.js. */
function public_item(array $row): array
{
    $language = fn (string $l): array => array_filter([
        'title' => $row["{$l}_title"],
        'excerpt' => $row["{$l}_excerpt"],
        'lead' => $row["{$l}_lead"],
        'body' => $row["{$l}_body"],
    ], fn ($text) => $text !== '');

    $item = ['slug' => $row['slug'], 'image' => image_url($row['image'])];
    if ($row['type'] !== 'care') {
        $item += ['author' => $row['author'], 'date' => $row['item_date']];
    }
    if ($row['contact_name'] . $row['contact_phone'] . $row['contact_email'] !== '') {
        $item['contact'] = array_filter([
            'name' => $row['contact_name'] !== '' ? ['de' => $row['contact_name'], 'en' => $row['contact_name']] : null,
            'mobile' => $row['contact_phone'] !== '' ? ['label' => $row['contact_phone'], 'href' => phone_link($row['contact_phone'])] : null,
            'email' => $row['contact_email'] ?: null,
        ]);
    }
    return $item + ['de' => $language('de'), 'en' => $language('en')];
}

/** Everything the website shows: { news, jobs, internships, care, servicePages } */
function public_content(): array
{
    $content = [];
    foreach (TYPES as $type) {
        $content[$type] = array_map('public_item', list_items($type));
    }
    return $content + ['servicePages' => service_pages_open()];
}
