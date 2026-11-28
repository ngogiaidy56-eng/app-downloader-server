<?php
// Endpoint PHP đơn giản cho hosting hỗ trợ PHP. GitHub Pages không chạy PHP;
// khi dùng Express, frontend sử dụng các endpoint /api/apps và /api/download/:id.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$route = $_GET['route'] ?? 'apps';
$dataFile = __DIR__ . '/data.json';
$apps = [];
if (is_file($dataFile)) {
    $decoded = json_decode((string) file_get_contents($dataFile), true);
    if (is_array($decoded)) $apps = $decoded;
}
if ($route === 'apps' && $method === 'GET') {
    echo json_encode($apps, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
if ($route === 'download' && $method === 'GET') {
    $id = (string) ($_GET['id'] ?? '');
    foreach ($apps as $app) {
        if (!isset($app['id']) || !hash_equals((string) $app['id'], $id)) continue;
        $filename = basename((string) ($app['filename'] ?? ''));
        $file = __DIR__ . '/uploads/' . $filename;
        if ($filename === '' || !is_file($file)) break;
        header_remove('Content-Type');
        header('Content-Type: application/octet-stream');
        header('Content-Disposition: attachment; filename="' . rawurlencode($filename) . '"');
        header('Content-Length: ' . filesize($file));
        readfile($file);
        exit;
    }
    http_response_code(404);
    echo json_encode(['error' => 'Không tìm thấy tệp tải xuống.'], JSON_UNESCAPED_UNICODE);
    exit;
}
http_response_code(404);
echo json_encode(['error' => 'Endpoint không tồn tại.'], JSON_UNESCAPED_UNICODE);
