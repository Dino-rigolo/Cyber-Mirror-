<?php
/**
 * UTILS.PHP - Fonctions utilitaires
 */

/**
 * Log une action
 */
function logAction($message, $level = 'INFO') {
    $timestamp = date('Y-m-d H:i:s');
    $logFile = __DIR__ . '/../logs/app.log';

    if (!is_dir(dirname($logFile))) {
        mkdir(dirname($logFile), 0777, true);
    }

    $logMessage = "[$timestamp] [$level] $message\n";
    file_put_contents($logFile, $logMessage, FILE_APPEND);
}

/**
 * Sanitize les données JSON
 */
function sanitizeJSON($data) {
    return json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
}

/**
 * Retourne une erreur formatée
 */
function errorResponse($message, $code = 400) {
    http_response_code($code);
    echo json_encode([
        'error' => true,
        'message' => $message,
        'timestamp' => date('Y-m-d H:i:s')
    ]);
    exit;
}

/**
 * Retourne un succès formaté
 */
function successResponse($data) {
    echo json_encode([
        'error' => false,
        'data' => $data,
        'timestamp' => date('Y-m-d H:i:s')
    ]);
}
?>
