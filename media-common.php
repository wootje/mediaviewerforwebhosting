<?php
declare(strict_types=1);
// The directory containing index.php and index.html is always the media root.
const MEDIA_TYPES = [
    'jpg'=>'image/jpeg', 'jpeg'=>'image/jpeg', 'png'=>'image/png', 'gif'=>'image/gif',
    'webp'=>'image/webp', 'avif'=>'image/avif', 'apng'=>'image/apng', 'bmp'=>'image/bmp',
    'ico'=>'image/x-icon', 'mp4'=>'video/mp4', 'm4v'=>'video/mp4', 'webm'=>'video/webm',
    'ogg'=>'video/ogg', 'ogv'=>'video/ogg', 'mov'=>'video/quicktime', 'mkv'=>'video/x-matroska',
    'avi'=>'video/x-msvideo', 'mpg'=>'video/mpeg', 'mpeg'=>'video/mpeg',
];
function media_root(): string { return __DIR__; }
function media_path(string $relative): ?string {
    if ($relative === '') return media_root();
    $path = media_root();
    foreach (explode('/', $relative) as $index => $part) {
        if ($part === '' || $part[0] === '.' || str_contains($part, "\0") || str_contains($part, '\\')) return null;
        if ($index === 0 && strtolower($part) === 'ajax') return null;
        $path .= DIRECTORY_SEPARATOR . $part;
        if (is_link($path)) return null;
    }
    $real = realpath($path);
    return $real !== false && str_starts_with($real, rtrim(media_root(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR) ? $real : null;
}
function media_type(string $path): ?string {
    return MEDIA_TYPES[strtolower(pathinfo($path, PATHINFO_EXTENSION))] ?? null;
}
function request_path(): ?string {
    $path = $_GET['path'] ?? '';
    return is_string($path) ? $path : null;
}
function media_headers(): void {
    header('X-Content-Type-Options: nosniff');
    header('Cache-Control: private, no-store');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: no-referrer');
}
