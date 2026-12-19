<?php
/**
 * The lists: /admin/?type=news | jobs | internships | care. News posts, jobs and
 * internships can be added, hidden, shown and deleted; the care services are a fixed set and only
 * edited, with a switch that turns their own pages on and off, all together.
 */
declare(strict_types=1);

require __DIR__ . '/../api/lib/view.php';
require __DIR__ . '/../api/lib/upload.php';

open_admin();
require_login();

$type = in_array($_GET['type'] ?? '', TYPES, true) ? $_GET['type'] : 'news';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    change_list($type);
    redirect("/admin/?type=$type");
}

$rows = list_items($type, true);
$live = count(array_filter($rows, fn (array $row): bool => !$row['hidden']));
[$title, $sub, $add, $column, $empty] = [
    'news' => [t('list.newsTitle'), t('list.newsSub', ['n' => $live]), t('list.newPost'), t('list.colPost'), t('list.emptyNews')],
    'jobs' => [t('list.jobsTitle'), t('list.jobsSub', ['n' => $live]), t('list.newJob'), t('list.colJob'), t('list.emptyJobs')],
    'internships' => [t('list.internshipsTitle'), t('list.internshipsSub', ['n' => $live]), t('list.newInternship'), t('list.colInternship'), t('list.emptyInternships')],
    'care' => [t('care.title'), t('care.sub', ['n' => $live]), '', t('care.col'), ''],
][$type];

panel_start($title, $type);
page_head($title, $sub, $type === 'care' ? '' : "<a href=\"/admin/edit.php?type=$type\" class=\"ad-button\">" . icon('plus') . h($add) . '</a>');

if ($type === 'care') {
    $open = service_pages_open();
    echo '<form method="post" class="ad-panel ad-switchrow">' . csrf_field() . '<div><h2 id="service-pages" class="ad-panel-title">' . h(t('care.pages.title')) . '</h2>'
        . '<p id="service-pages-text" class="ad-hint">' . h(t($open ? 'care.pages.on' : 'care.pages.off')) . '</p></div>'
        . '<button type="submit" name="action" value="' . ($open ? 'pages-off' : 'pages-on') . '" role="switch" aria-checked="' . ($open ? 'true' : 'false') . '" aria-labelledby="service-pages" aria-describedby="service-pages-text" class="ad-switch">'
        . '<span class="ad-switch-track" aria-hidden="true"></span><span aria-hidden="true">' . h(t($open ? 'care.pages.stateOn' : 'care.pages.stateOff')) . '</span></button></form>';
}

if ($type !== 'care' && array_filter($rows, fn (array $row): bool => (bool) $row['mock'])) {
    echo '<form method="post" class="ad-notice ad-notice--info" data-confirm="' . h(t('mocks.confirm')) . '">' . csrf_field() . icon('alert', 18) . '<p>' . h(t('mocks.note')) . '</p>'
        . '<button type="submit" name="action" value="delete-samples" class="ad-button ad-button--danger-quiet ad-button--small">' . h(t('mocks.button')) . '</button></form>';
}

if (!$rows) {
    echo '<p class="ad-empty">' . h($empty) . '</p>';
} else {
    echo '<div class="ad-table-wrap"><table class="ad-table"><thead><tr><th scope="col">' . h($column) . '</th><th scope="col"' . ($type === 'care' ? '' : ' class="ad-num"') . '>'
        . h($type === 'care' ? t('care.colAddress') : t('list.colDate')) . '</th><th scope="col">' . h(t('list.colStatus')) . '</th><th scope="col"><span class="ad-sr">' . h(t('list.edit')) . '</span></th></tr></thead><tbody>'
        . implode('', array_map('list_row', $rows)) . '</tbody></table></div>';
}
panel_end();

function list_row(array $row): string
{
    $title = h($row['de_title']);
    $edit = h("/admin/edit.php?type={$row['type']}&slug={$row['slug']}");
    $date = $row['item_date'] ? date(admin_lang() === 'en' ? 'd M Y' : 'd.m.Y', strtotime($row['item_date'])) : '';
    $class = trim(($row['mock'] ? 'is-mock ' : '') . ($row['hidden'] ? 'is-hidden' : ''));

    $status = match (true) {
        (bool) $row['hidden'] => '<span class="ad-pill ad-pill--quiet" title="' . h(t('list.statusHiddenHint')) . '">' . icon('eyeOff', 14) . h(t('list.statusHidden')) . '</span>',
        (bool) $row['mock'] => '<span class="ad-pill ad-pill--warn">' . icon('alert', 14) . h($row['type'] === 'care' ? t('care.statusPlaceholder') : t('list.statusMock')) . '</span>',
        default => '<span class="ad-status"><span class="ad-dot" aria-hidden="true"></span>' . h(t('list.statusLive')) . '</span>',
    };

    $view = '';
    if (!$row['hidden'] && ($row['type'] !== 'care' || service_pages_open())) {
        foreach (['de' => t('list.viewDe'), 'en' => t('list.viewEn')] as $lang => $name) {
            $label = h(t('list.view') . " ($name)");
            $address = h(site('paths')[$row['type']][$lang] . "/{$row['slug']}");
            $view .= "<a href=\"$address\" target=\"_blank\" rel=\"noreferrer\" class=\"ad-iconbutton\" title=\"$label\"><span class=\"ad-lang-tag\" aria-hidden=\"true\">" . strtoupper($lang) . "</span><span class=\"ad-sr\">$label</span></a>";
        }
    }
    $button = fn (string $action, string $icon, string $label, string $class = ''): string => "<button type=\"submit\" name=\"action\" value=\"$action\" class=\"ad-iconbutton $class\" title=\"" . h($label) . "\">" . icon_label($icon, "$label: {$row['de_title']}") . '</button>';
    $form = fn (string $content, string $confirm = ''): string => '<form method="post" class="ad-inline-form"' . ($confirm ? ' data-confirm="' . h($confirm) . '"' : '') . '>' . csrf_field() . "<input type=\"hidden\" name=\"slug\" value=\"" . h($row['slug']) . "\">$content</form>";

    return "<tr class=\"$class\"><td class=\"ad-cell-first\"><div class=\"ad-cell-main\"><img src=\"" . h(image_url($row['image'])) . "\" alt=\"\" class=\"ad-thumb\" loading=\"lazy\"><span class=\"ad-cell-text\"><a href=\"$edit\" class=\"ad-cell-title\">$title</a>"
        . '<span class="ad-cell-sub" lang="en">' . h($row['en_title']) . '</span></span></div></td>'
        . ($row['type'] === 'care' ? '<td class="ad-cell-quiet">' . h(site('paths')['care']['de'] . "/{$row['slug']}") . '</td>' : "<td class=\"ad-num ad-cell-quiet\">$date</td>")
        . "<td>$status</td><td class=\"ad-cell-actions\">$view"
        . "<a href=\"$edit\" class=\"ad-iconbutton\" title=\"" . h(t('list.edit')) . '">' . icon_label('edit', t('list.edit') . ": {$row['de_title']}") . '</a>'
        . ($row['type'] === 'care' ? '' :
            $form($row['hidden'] ? $button('show', 'eye', t('list.show')) : $button('hide', 'eyeOff', t('list.hide')))
            . $form($button('delete', 'trash', t('list.delete'), 'ad-iconbutton--danger'), t('dialog.deleteText', ['title' => $row['de_title']])))
        . '</td></tr>';
}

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
