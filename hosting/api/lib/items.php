<?php
/** News posts, jobs and care services in the database. */
declare(strict_types=1);

require_once __DIR__ . '/core.php';

const TYPES = ['news', 'jobs', 'care'];

/** Columns the admin and the installer write (updated_at and id are the database's). */
const ITEM_COLUMNS = [
    'type', 'slug', 'image', 'hidden', 'mock', 'author', 'item_date', 'icon', 'position',
    'contact_name', 'contact_phone', 'contact_email',
    'de_title', 'de_excerpt', 'de_lead', 'de_body', 'en_title', 'en_excerpt', 'en_lead', 'en_body',
];

/** Rows of one kind as the site lists them: care services by position, the others newest first. */
function list_items(string $type, bool $withHidden = false): array
{
    $order = $type === 'care' ? 'position, id' : 'item_date DESC, id DESC';
    $visible = $withHidden ? '' : ' AND hidden = 0';
    return query('SELECT * FROM ' . table('items') . " WHERE type = ?$visible ORDER BY $order", [$type])->fetchAll();
}

function find_item(string $type, string $slug): ?array
{
    return query('SELECT * FROM ' . table('items') . ' WHERE type = ? AND slug = ?', [$type, $slug])->fetch() ?: null;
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
    if ($row['type'] === 'care') {
        $item['icon'] = $row['icon'] ?: $row['slug'];
    } else {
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

/** Everything the website shows: { news, jobs, care } */
function public_content(): array
{
    $content = [];
    foreach (TYPES as $type) {
        $content[$type] = array_map('public_item', list_items($type));
    }
    return $content;
}
