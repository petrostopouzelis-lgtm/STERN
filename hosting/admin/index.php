<?php
/**
 * /admin/ is the overview, as (panel)/page.node.js of the Node admin: the newest news posts,
 * jobs and internships. /admin/?type=news | jobs | internships | care are the lists. News posts,
 * jobs and internships can be added, hidden, shown and deleted; the care services are a fixed
 * set and only edited, with a switch that turns their own pages on and off, all together.
 */
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';
require __DIR__ . '/../api/lib/upload.php';

/** The kinds on the overview, and the rows of each there. */
const OPENING_LISTS = ['news', 'jobs', 'internships'];
const OVERVIEW_ROWS = 5;

open_admin();
require_login();

$type = in_array($_GET['type'] ?? '', TYPES, true) ? $_GET['type'] : null;

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $type !== null) {
    change_list($type);
    redirect(posted('back') === 'overview' ? '/admin/' : "/admin/?type=$type");
}

$type === null ? show_overview() : show_list($type);

/* ---------- the pages ---------- */

function show_overview(): void
{
    $rows = array_combine(OPENING_LISTS, array_map(fn (string $type): array => list_items($type, true), OPENING_LISTS));
    $live = fn (string $type): int => count(array_filter($rows[$type], fn (array $row): bool => !$row['hidden']));
    $mocks = count(array_filter(array_merge(...array_values($rows)), fn (array $row): bool => (bool) $row['mock']));
    $sub = match (true) {
        $mocks > 1 => t('overview.findingMocks', ['n' => $mocks]),
        $mocks === 1 => t('overview.findingMock'),
        default => t('overview.findingReady', ['news' => $live('news'), 'jobs' => $live('jobs'), 'internships' => $live('internships')]),
    };

    panel_start(t('overview.title'), 'overview');
    page_head(t('overview.title'), $sub, '<a href="/admin/edit.php?type=jobs" class="ad-button ad-button--secondary">' . icon('plus') . h(t('list.newJob')) . '</a>'
        . '<a href="/admin/edit.php?type=news" class="ad-button">' . icon('plus') . h(t('list.newPost')) . '</a>');

    echo '<div class="ad-stack">';
    foreach (OPENING_LISTS as $type) {
        echo "<section class=\"ad-panel\" aria-labelledby=\"ov-$type\"><div class=\"ad-panel-head\"><h2 id=\"ov-$type\" class=\"ad-panel-title\">" . h(t("nav.$type"))
            . ' <span class="ad-panel-count">' . count($rows[$type]) . "</span></h2><a href=\"/admin/?type=$type\" class=\"ad-link\">" . h(t('overview.viewAll')) . '</a></div>'
            . item_table($type, array_slice($rows[$type], 0, OVERVIEW_ROWS), false) . '</section>';
    }
    echo '</div>';
    panel_end();
}

function show_list(string $type): void
{
    $rows = list_items($type, true);
    $live = count(array_filter($rows, fn (array $row): bool => !$row['hidden']));
    [$title, $sub, $add] = [
        'news' => [t('list.newsTitle'), t('list.newsSub', ['n' => $live]), t('list.newPost')],
        'jobs' => [t('list.jobsTitle'), t('list.jobsSub', ['n' => $live]), t('list.newJob')],
        'internships' => [t('list.internshipsTitle'), t('list.internshipsSub', ['n' => $live]), t('list.newInternship')],
        'care' => [t('care.title'), t('care.sub', ['n' => count($rows)]), ''],
    ][$type];

    panel_start($title, $type);
    page_head($title, $sub, $type === 'care' ? '' : "<a href=\"/admin/edit.php?type=$type\" class=\"ad-button\">" . icon('plus') . h($add) . '</a>');

    if ($type === 'care') {
        $open = service_pages_open();
        echo '<form method="post" class="ad-panel ad-switchrow">' . csrf_field() . '<div><h2 id="service-pages" class="ad-panel-title">' . h(t('care.pages.title')) . '</h2>'
            . '<p id="service-pages-text" class="ad-hint">' . h(t($open ? 'care.pages.on' : 'care.pages.off')) . '</p></div>'
            . '<button type="submit" name="action" value="' . ($open ? 'pages-off' : 'pages-on') . '" role="switch" aria-checked="' . ($open ? 'true' : 'false') . '" aria-labelledby="service-pages" aria-describedby="service-pages-text" class="ad-switch">'
            . '<span class="ad-switch-track" aria-hidden="true"></span><span aria-hidden="true">' . h(t($open ? 'care.pages.stateOn' : 'care.pages.stateOff')) . '</span></button></form>';
        echo care_table($rows);
        panel_end();
        return;
    }

    if (array_filter($rows, fn (array $row): bool => (bool) $row['mock'])) {
        echo '<form method="post" class="ad-notice ad-notice--info" data-confirm="' . h(confirm_texts(t('mocks.confirm'))) . '">' . csrf_field() . icon('alert', 18) . '<p>' . h(t('mocks.note')) . '</p>'
            . '<input type="hidden" name="action" value="delete-samples"><button type="submit" class="ad-button ad-button--danger-quiet ad-button--small">' . h(t('mocks.button')) . '</button></form>';
    }
    echo item_table($type, $rows, true);
    panel_end();
}

/* ---------- the tables ---------- */

/**
 * News posts, jobs or internships as a table, as ItemTable.js of the Node admin: thumbnail, German
 * title (opens the form) with the English one under it, author, date, status, and the actions.
 * $full: the list page, with tabs (all / own / mockups), a search (admin.js) and the author column;
 * otherwise the compact table of the overview, whose buttons come back to the overview.
 */
function item_table(string $type, array $rows, bool $full): string
{
    if (!$rows) {
        return '<p class="ad-empty">' . h(t(['news' => 'list.emptyNews', 'jobs' => 'list.emptyJobs', 'internships' => 'list.emptyInternships'][$type])) . '</p>';
    }
    $html = '<div class="ad-table-wrap"' . ($full ? ' data-table' : '') . '>';
    if ($full) {
        $mocks = count(array_filter($rows, fn (array $row): bool => (bool) $row['mock']));
        $html .= '<div class="ad-tabs" role="tablist" aria-label="' . h(t('list.colStatus')) . '">';
        foreach (['all' => [t('list.tabAll'), count($rows)], 'live' => [t('list.tabLive'), count($rows) - $mocks], 'mock' => [t('list.tabMock'), $mocks]] as $id => [$label, $count]) {
            $html .= "<button type=\"button\" role=\"tab\" aria-selected=\"" . ($id === 'all' ? 'true' : 'false') . "\" class=\"ad-tab\" data-tab=\"$id\">" . h($label) . "<span class=\"ad-tab-count\">$count</span></button>";
        }
        $html .= '</div><div class="ad-toolbar"><label class="ad-search">' . icon('search') . '<span class="ad-sr">' . h(t('list.search')) . '</span>'
            . '<input type="search" placeholder="' . h(t('list.searchPlaceholder')) . '" data-search></label>'
            . '<span class="ad-muted ad-num" data-count="' . h(t('list.count')) . '">' . h(t('list.count', ['n' => count($rows), 'total' => count($rows)])) . '</span></div>';
    }
    $column = t(['news' => 'list.colPost', 'jobs' => 'list.colJob', 'internships' => 'list.colInternship'][$type]);
    $html .= '<table class="ad-table' . ($full ? '' : ' ad-table--compact') . '"><thead><tr><th scope="col">' . h($column) . '</th>'
        . ($full ? '<th scope="col">' . h(t('list.colAuthor')) . '</th>' : '')
        . '<th scope="col" class="ad-num">' . h(t('list.colDate')) . '</th><th scope="col">' . h(t('list.colStatus')) . '</th>'
        . '<th scope="col"><span class="ad-sr">' . h(t('list.view')) . '</span></th></tr></thead><tbody>'
        . implode('', array_map(fn (array $row): string => item_row($row, $full), $rows));
    if ($full) { // shown by admin.js when the tab or the search leaves nothing
        $html .= '<tr data-empty hidden><td colspan="5" class="ad-empty-row" data-empty-tab="' . h(t('list.emptyTab')) . '" data-empty-filter="' . h(t('list.emptyFilter')) . '"></td></tr>';
    }
    return $html . '</tbody></table></div>';
}

function item_row(array $row, bool $full): string
{
    $title = $row['de_title'];
    $edit = h("/admin/edit.php?type={$row['type']}&slug={$row['slug']}");
    $date = $row['item_date'] ? date(admin_lang() === 'en' ? 'd M Y' : 'd.m.Y', strtotime($row['item_date'])) : '';
    $author = (string) $row['author'];
    $class = trim(($row['mock'] ? 'is-mock ' : '') . ($row['hidden'] ? 'is-hidden' : ''));
    $search = mb_strtolower(implode("\n", [$title, $row['en_title'], $row['slug'], $author]));

    $status = match (true) {
        (bool) $row['hidden'] => '<span class="ad-pill ad-pill--quiet" title="' . h(t('list.statusHiddenHint')) . '">' . icon('eyeOff', 14) . h(t('list.statusHidden')) . '</span>',
        (bool) $row['mock'] => '<span class="ad-pill ad-pill--warn" title="' . h(t('list.statusMock')) . '">' . icon('alert', 14) . h($full ? t('list.statusMock') : t('list.statusMockShort')) . '</span>',
        default => '<span class="ad-status"><span class="ad-dot" aria-hidden="true"></span>' . h(t('list.statusLive')) . '</span>',
    };

    $back = $full ? '' : '<input type="hidden" name="back" value="overview">';
    $form = fn (string $action, string $content, string $confirm = ''): string => '<form method="post" action="/admin/?type=' . $row['type'] . '" class="ad-inline-form"' . ($confirm ? ' data-confirm="' . h($confirm) . '"' : '') . '>'
        . csrf_field() . '<input type="hidden" name="slug" value="' . h($row['slug']) . "\"><input type=\"hidden\" name=\"action\" value=\"$action\">$back$content</form>";
    $button = fn (string $icon, string $label, string $class = ''): string => "<button type=\"submit\" class=\"ad-iconbutton $class\" title=\"" . h("$label: $title") . '">' . icon_label($icon, "$label: $title") . '</button>';
    $toggle = $row['hidden'] ? ['show', 'eye', t('list.show')] : ['hide', 'eyeOff', t('list.hide')];

    return '<tr' . ($class ? " class=\"$class\"" : '') . ($full ? ' data-mock="' . ($row['mock'] ? '1' : '0') . '" data-text="' . h($search) . '"' : '') . '>'
        . '<td class="ad-cell-first"><div class="ad-cell-main"><img src="' . h(image_url($row['image'])) . '" alt="" class="ad-thumb" loading="lazy"><span class="ad-cell-text">'
        . "<a href=\"$edit\" class=\"ad-cell-title\">" . h($title) . '</a><span class="ad-cell-sub" lang="en">' . h($row['en_title']) . '</span>'
        . '<span class="ad-cell-sub ad-cell-phone">' . h($date . ($author !== '' ? " · $author" : '')) . '</span></span></div></td>'
        . ($full ? '<td class="ad-cell-quiet">' . ($author !== '' ? h($author) : '&ndash;') . '</td>' : '')
        . '<td class="ad-num ad-cell-quiet"><time datetime="' . h((string) $row['item_date']) . "\">$date</time></td>"
        . "<td>$status</td><td class=\"ad-cell-actions\">" . ($row['hidden'] ? '' : view_links($row))
        . "<a href=\"$edit\" class=\"ad-iconbutton\" title=\"" . h(t('list.edit') . ": $title") . '">' . icon_label('edit', t('list.edit') . ": $title") . '</a>'
        . $form($toggle[0], $button($toggle[1], $toggle[2]))
        . $form('delete', $button('trash', t('list.delete'), 'ad-iconbutton--danger'), confirm_texts(t('dialog.deleteText', ['title' => $title])))
        . '</td></tr>';
}

/** The care services, as care/page.node.js: edited and viewed, none added, hidden or deleted. */
function care_table(array $rows): string
{
    $html = '<div class="ad-table-wrap"><table class="ad-table"><thead><tr><th scope="col">' . h(t('care.col')) . '</th><th scope="col">' . h(t('care.colAddress')) . '</th>'
        . '<th scope="col">' . h(t('list.colStatus')) . '</th><th scope="col"><span class="ad-sr">' . h(t('care.edit')) . '</span></th></tr></thead><tbody>';
    foreach ($rows as $row) {
        $edit = h("/admin/edit.php?type=care&slug={$row['slug']}");
        $status = $row['mock']
            ? '<span class="ad-pill ad-pill--warn" title="' . h(t('care.statusPlaceholderHint')) . '">' . icon('alert', 14) . h(t('care.statusPlaceholder')) . '</span>'
            : '<span class="ad-status"><span class="ad-dot" aria-hidden="true"></span>' . h(t('list.statusLive')) . '</span>';
        $html .= '<tr><td class="ad-cell-first"><div class="ad-cell-main"><img src="' . h(image_url($row['image'])) . '" alt="" class="ad-thumb" loading="lazy"><span class="ad-cell-text">'
            . "<a href=\"$edit\" class=\"ad-cell-title\">" . h($row['de_title']) . '</a><span class="ad-cell-sub" lang="en">' . h($row['en_title']) . '</span></span></div></td>'
            . '<td class="ad-cell-quiet">' . h(site('paths')['care']['de'] . "/{$row['slug']}") . "</td><td>$status</td>"
            . '<td class="ad-cell-actions">' . (service_pages_open() ? view_links($row) : '')
            . "<a href=\"$edit\" class=\"ad-button ad-button--secondary ad-button--small\">" . icon('edit') . h(t('care.edit')) . '<span class="ad-sr">: ' . h($row['de_title']) . '</span></a></td></tr>';
    }
    return $html . '</tbody></table></div>';
}

/** The two "view on the website" buttons of a row: DE and EN. */
function view_links(array $row): string
{
    $html = '';
    foreach (['de' => t('list.viewDe'), 'en' => t('list.viewEn')] as $lang => $name) {
        $label = h(t('list.view') . " ($name)");
        $address = h(site('paths')[$row['type']][$lang] . "/{$row['slug']}");
        $html .= "<a href=\"$address\" target=\"_blank\" rel=\"noreferrer\" class=\"ad-iconbutton\" title=\"$label\"><span class=\"ad-lang-tag\">" . strtoupper($lang) . "</span><span class=\"ad-sr\">$label</span></a>";
    }
    return $html;
}

/** The words of the "Delete?" window (ConfirmDialog.js), for admin.js. */
function confirm_texts(string $text): string
{
    return script_json(['title' => t('dialog.deleteTitle'), 'text' => $text, 'cancel' => t('dialog.cancel'), 'confirm' => t('dialog.confirm'), 'working' => t('dialog.working')]);
}

/* ---------- the buttons ---------- */

/** Carries out the pressed button of a list. */
function change_list(string $type): void
{
    $action = posted('action');
    if ($type === 'care') { // a fixed set: only the switch
        if ($action === 'pages-on' || $action === 'pages-off') {
            save_service_pages($action === 'pages-on');
            flash(t($action === 'pages-on' ? 'care.pages.noticeOn' : 'care.pages.noticeOff'));
        }
        return;
    }
    if ($action === 'delete-samples') {
        $count = query('DELETE FROM ' . table('items') . ' WHERE type = ? AND mock = 1', [$type])->rowCount();
        flash(t('notice.deletedMocks', ['n' => $count]));
        return;
    }

    $row = find_item($type, posted('slug'));
    if (!$row) {
        return;
    }
    if ($action === 'hide' || $action === 'show') {
        save_item($row['id'], ['hidden' => $action === 'hide' ? 1 : 0]);
        flash(t($action === 'hide' ? 'notice.hid' : 'notice.shown', ['title' => $row['de_title']]));
    }
    if ($action === 'delete') {
        query('DELETE FROM ' . table('items') . ' WHERE id = ?', [$row['id']]);
        delete_unused_image($row['image']);
        flash(t('notice.deleted', ['title' => $row['de_title']]));
    }
}
