<?php
/**
 * SCORING.PHP - Score Calculation Engine
 * Calculates user scores based on answers (0-100 direct calculation)
 */

header('Content-Type: application/json');

// Load questions config
$questionsFile = __DIR__ . '/../config/questions.json';
if (!file_exists($questionsFile)) {
    http_response_code(500);
    echo json_encode(['error' => 'Questions config not found']);
    exit;
}

$questionsData = json_decode(file_get_contents($questionsFile), true);
$questions = $questionsData['questions'];

// Handle POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input || !isset($input['answers'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid request']);
        exit;
    }
    
    $results = calculateScores($input['answers'], $questions);
    echo json_encode($results);
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}

/**
 * Calculate all scores
 */
function calculateScores($answers, $questions) {
    $themeScores = [
        'passwords' => 0,
        'navigation' => 0,
        'emails' => 0,
        'social' => 0
    ];
    
    $themeMaxPoints = [
        'passwords' => 40,
        'navigation' => 30,
        'emails' => 20,
        'social' => 10
    ];
    
    // Process each answer
    foreach ($questions as $question) {
        $qId = $question['id'];
        
        if (isset($answers[$qId])) {
            $points = $answers[$qId]['points'] ?? 0;
            $theme = $question['theme'];
            $themeScores[$theme] += $points;
        }
    }
    
    // Global score (direct 0-100)
    $globalScore = array_sum($themeScores);
    
    // Risk level
    if ($globalScore <= 33) {
        $riskLevel = 'low';
    } elseif ($globalScore <= 66) {
        $riskLevel = 'moderate';
    } else {
        $riskLevel = 'high';
    }
    
    // Top risks (themes with highest scores)
    $risks = [];
    foreach ($themeScores as $theme => $score) {
        $risks[] = ['theme' => $theme, 'score' => $score];
    }
    usort($risks, function($a, $b) { return $b['score'] - $a['score']; });
    $topRisks = array_slice($risks, 0, 3);
    
    return [
        'globalScore' => $globalScore,
        'themeScores' => $themeScores,
        'themeMaxPoints' => $themeMaxPoints,
        'riskLevel' => $riskLevel,
        'topRisks' => $topRisks,
        'timestamp' => date('Y-m-d H:i:s')
    ];
}
?>
