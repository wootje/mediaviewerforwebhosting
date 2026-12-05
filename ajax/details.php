<?php
declare(strict_types=1);
require dirname(__DIR__) . '/media-common.php';
media_headers();
header('Content-Type: application/json; charset=utf-8');
$relative = request_path(); $file = $relative === null ? null : media_path($relative);
if ($file === null || media_type($file) === null || !is_file($file) || !is_readable($file) || ($stat = @stat($file)) === false) {
    http_response_code(404); echo '{"error":"Bestand niet toegankelijk."}'; exit;
}
echo json_encode(['size'=>$stat['size'], 'modified'=>$stat['mtime']]);
