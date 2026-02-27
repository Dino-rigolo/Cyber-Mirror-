<?php
/**
 * API endpoint to serve questions.json
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Load questions from config directory
$configFile = __DIR__ . '/config/questions.json';

if (!file_exists($configFile)) {
    http_response_code(404);
    echo json_encode(['error' => 'Questions file not found']);
    exit;
}

$content = file_get_contents($configFile);
echo $content;
