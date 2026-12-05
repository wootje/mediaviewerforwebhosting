<?php
declare(strict_types=1);
header('Content-Type: text/html; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'none'; script-src 'self'; style-src 'self'; form-action 'none'; frame-ancestors 'none'");
readfile(__DIR__ . '/index.html');
