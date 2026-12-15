<?php
/** Images uploaded in the admin: checked, drawn anew and stored in /media/. */
declare(strict_types=1);

require_once __DIR__ . '/items.php';

const IMAGE_BYTES = 8 * 1024 * 1024;
const IMAGE_PIXELS = 40_000_000; // larger ones would need more memory than shared hosting gives
const IMAGE_SIDE = 2000; // stored no larger than this

function media_dir(): string
{
    return rtrim((string) setting('media_dir'), '/') ?: API_DIR . '/../media';
}

/**
 * Stores the file of a form field and returns its address ("/media/<name>"), or
 * null if none was chosen. Throws an UploadError with an error code of the
 * dictionary ("imageSize", "imageType", "imageFailed") if it can't be used.
 *
 * The picture is decoded and written again, as WebP where the host can, so only
 * the picture itself is kept: no hidden code, no location data from a phone.
 */
function store_upload(string $field, string $slug): ?string
{
    $file = $_FILES[$field] ?? null;
    if (!$file || is_array($file['error']) || $file['error'] === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    if (in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) || $file['size'] > IMAGE_BYTES) {
        throw new UploadError('imageSize');
    }
    if ($file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
        throw new UploadError('imageFailed');
    }

    // the kind is read from the file itself, never from its name or what the browser says
    $readers = [
        'image/jpeg' => 'imagecreatefromjpeg',
        'image/png' => 'imagecreatefrompng',
        'image/webp' => 'imagecreatefromwebp',
        'image/avif' => 'imagecreatefromavif',
    ];
    $read = $readers[(new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name'])] ?? null;
    $size = $read ? @getimagesize($file['tmp_name']) : false;
    if (!$read || !function_exists($read) || !$size) {
        throw new UploadError('imageType');
    }
    if ($size[0] * $size[1] > IMAGE_PIXELS) {
        throw new UploadError('imageSize');
    }
    @ini_set('memory_limit', '256M');
    $image = @$read($file['tmp_name']);
    if (!$image) {
        throw new UploadError('imageType');
    }

    $image = upright($image, $file['tmp_name'], $size[2]);
    $scale = min(1, IMAGE_SIDE / max(imagesx($image), imagesy($image)));
    $width = max(1, (int) round(imagesx($image) * $scale));
    $height = max(1, (int) round(imagesy($image) * $scale));
    $copy = imagecreatetruecolor($width, $height);
    imagealphablending($copy, false);
    imagesavealpha($copy, true);
    imagecopyresampled($copy, $image, 0, 0, 0, 0, $width, $height, imagesx($image), imagesy($image));

    [$extension, $write] = match (true) {
        function_exists('imagewebp') => ['webp', fn (string $path) => imagewebp($copy, $path, 82)],
        $size[2] === IMAGETYPE_PNG => ['png', fn (string $path) => imagepng($copy, $path, 8)],
        default => ['jpg', fn (string $path) => imagejpeg($copy, $path, 85)],
    };
    $name = "$slug-" . bin2hex(random_bytes(6)) . ".$extension";
    $path = media_dir() . "/$name";
    if (!@$write($path)) {
        error_log("admin: $path can't be written. Is the media folder there and writable?");
        throw new UploadError('imageFailed');
    }
    @chmod($path, 0644);
    return "/media/$name";
}

/** Phones store photos sideways with a note how to turn them; the note is not kept, so turn the picture. */
function upright(GdImage $image, string $path, int $type): GdImage
{
    if ($type !== IMAGETYPE_JPEG || !function_exists('exif_read_data')) {
        return $image;
    }
    $exif = @exif_read_data($path) ?: [];
    $angle = [3 => 180, 6 => -90, 8 => 90][$exif['Orientation'] ?? 1] ?? 0;
    return $angle ? (imagerotate($image, $angle, 0) ?: $image) : $image;
}

/** Deletes an uploaded image no item uses any more. Pictures that are part of the site are left alone. */
function delete_unused_image(string $image): void
{
    if (!preg_match('~^/media/([a-z0-9-]+\.(?:jpg|png|webp))$~D', $image, $match)) {
        return;
    }
    if (!query('SELECT COUNT(*) FROM ' . table('items') . ' WHERE image = ?', [$image])->fetchColumn()) {
        @unlink(media_dir() . "/$match[1]");
    }
}

final class UploadError extends RuntimeException
{
}
