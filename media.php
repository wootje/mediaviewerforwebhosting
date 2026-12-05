<?php
declare(strict_types=1);
require __DIR__ . '/media-common.php';
media_headers();
header("Content-Security-Policy: default-src 'none'; sandbox");
$relative = request_path();
$file = $relative === null ? null : media_path($relative);
$type = $file === null ? null : media_type($file);
if ($file === null || $type === null || !is_file($file) || !is_readable($file)) {
    http_response_code(404); exit('Bestand niet gevonden.');
}
// Do not serve active content disguised as an image or video.
$actual = (new finfo(FILEINFO_MIME_TYPE))->file($file);
$aliases = ['image/apng'=>['image/png'], 'image/x-icon'=>['image/vnd.microsoft.icon'],
    'image/bmp'=>['image/x-ms-bmp'], 'video/ogg'=>['application/ogg'],
    'video/mp4'=>['video/x-m4v'], 'video/x-matroska'=>['video/webm']];
if ($actual !== $type && !in_array($actual, $aliases[$type] ?? [], true)) {
    http_response_code(415); exit('Bestandstype niet ondersteund.');
}
if (!in_array($_SERVER['REQUEST_METHOD'] ?? 'GET', ['GET','HEAD'], true)) {
    header('Allow: GET, HEAD'); http_response_code(405); exit;
}
@ini_set('zlib.output_compression', '0');
$handle = @fopen($file, 'rb');
if ($handle === false) { http_response_code(404); exit; }
$stat = fstat($handle);
if ($stat === false) { fclose($handle); http_response_code(500); exit; }
$size = $stat['size'];
$start = 0; $end = $size - 1;
header('Content-Type: ' . $type);
header('Cache-Control: private, max-age=60');
$etag = '"' . hash('sha256', $file . ':' . $size . ':' . $stat['mtime'] . ':' . $stat['ctime']) . '"';
header('ETag: ' . $etag);
if (($_SERVER['HTTP_IF_NONE_MATCH'] ?? '') === $etag && !isset($_SERVER['HTTP_RANGE'])) { http_response_code(304); fclose($handle); exit; }
header('Accept-Ranges: bytes');
$range = $_SERVER['HTTP_RANGE'] ?? '';
if ($range !== '' && !str_contains($range, ',') && (!isset($_SERVER['HTTP_IF_RANGE']) || $_SERVER['HTTP_IF_RANGE'] === $etag)) {
    if (!preg_match('/^bytes=(\d*)-(\d*)$/D', $range, $m) || ($m[1] === '' && $m[2] === '') || $size === 0) {
        header("Content-Range: bytes */$size"); http_response_code(416); fclose($handle); exit;
    }
    if ($m[1] === '') { $start = max(0, $size - (int)$m[2]); }
    else { $start = (int)$m[1]; if ($m[2] !== '') $end = min($end, (int)$m[2]); }
    if ($start > $end || $start >= $size) { header("Content-Range: bytes */$size"); http_response_code(416); fclose($handle); exit; }
    http_response_code(206); header("Content-Range: bytes $start-$end/$size");
}
$remaining = max(0, $end - $start + 1);
header('Content-Length: ' . $remaining);
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET') {
    while (ob_get_level() > 0) { if (!ob_end_clean()) break; }
    fseek($handle, $start);
    while ($remaining > 0 && !feof($handle) && !connection_aborted()) {
        $chunk = fread($handle, min(1048576, $remaining));
        if ($chunk === false || $chunk === '') break;
        echo $chunk; $remaining -= strlen($chunk);
    }
}
fclose($handle);
