<?php
// api/lead.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Метод не разрешен']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$phone = $input['phone'] ?? '';

if (empty($phone)) {
    http_response_code(400);
    echo json_encode(['error' => 'Телефон обязателен']);
    exit;
}

// ========== ВАШИ ДАННЫЕ (ГОТОВО) ==========
$botToken = '8607935221:AAFEWWrAKPsTSWq2PAHrAE8pWOaddDznXD4';
$chatId = '1062148525';
// ==========================================

$source = $input['source'] ?? 'margo-site';
$page = $input['page'] ?? 'не указана';
$createdAt = $input['createdAt'] ?? date('c');

$message = "🪑 НОВАЯ ЗАЯВКА 🪑\n\n📞 Телефон: $phone\n📱 Instagram: @sushko_pasha\n🌐 Страница: $page\n🕐 Время: $createdAt";

$telegramUrl = "https://api.telegram.org/bot$botToken/sendMessage";
$postData = http_build_query([
    'chat_id' => $chatId,
    'text' => $message,
]);

$options = [
    'http' => [
        'method' => 'POST',
        'header' => 'Content-Type: application/x-www-form-urlencoded',
        'content' => $postData,
    ],
];

$context = stream_context_create($options);
$result = file_get_contents($telegramUrl, false, $context);

if ($result === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Ошибка отправки']);
} else {
    echo json_encode(['success' => true]);
}
?>