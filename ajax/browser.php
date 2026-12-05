<?php
declare(strict_types=1);
require dirname(__DIR__) . '/media-common.php';
media_headers();
header('Content-Type: application/json; charset=utf-8');
$relative = request_path();
$folder = $relative === null ? null : media_path($relative);
if ($folder === null || !is_dir($folder) || !is_readable($folder)) {
    http_response_code(404); echo '{"error":"Map niet toegankelijk."}'; exit;
}
$folders = []; $files = [];
try {
    // Only the requested directory, no recursion, MIME probes, sizes or timestamps.
    foreach (new FilesystemIterator($folder, FilesystemIterator::SKIP_DOTS) as $entry) {
        $name = $entry->getFilename();
        if ($name[0] === '.' || str_contains($name, '\\') || !preg_match('//u', $name) || ($relative === '' && strtolower($name) === 'ajax')) continue;
        if ($entry->isLink()) continue;
        if ($entry->isDir()) { $folders[] = $name; continue; }
        if (media_type($name) !== null && $entry->isFile()) $files[] = $name;
    }
    echo json_encode(['folders'=>$folders,'files'=>$files], JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
} catch (Throwable $e) {
    http_response_code(500); echo '{"error":"Map kon niet worden gelezen."}';
}
