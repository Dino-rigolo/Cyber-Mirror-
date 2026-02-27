<?php
/**
 * LLM.PHP - LLM Synthesis Generation
 * Generates personalized feedback using Ollama or template responses
 */

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input || !isset($input['themeScores'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid request']);
    exit;
}

$synthesis = generateSynthesis(
    $input['themeScores'] ?? [],
    $input['topRisks'] ?? [],
    $input['riskLevel'] ?? 'moderate'
);

echo json_encode([
    'synthesis' => $synthesis,
    'timestamp' => date('Y-m-d H:i:s')
]);

/**
 * Generate synthesis based on scores
 */
function generateSynthesis($themeScores, $topRisks, $riskLevel) {
    // Try Ollama first
    $synthesis = callOllama($themeScores, $topRisks, $riskLevel);
    
    // Fallback to template if Ollama fails
    if (!$synthesis) {
        $synthesis = generateTemplateSynthesis($themeScores, $topRisks, $riskLevel);
    }
    
    return $synthesis;
}

/**
 * Call Ollama API
 */
function callOllama($themeScores, $topRisks, $riskLevel) {
    $ollamaUrl = getenv('OLLAMA_URL') ?? 'http://localhost:11434/api/generate';
    $model = getenv('OLLAMA_MODEL') ?? 'mistral';
    
    $prompt = buildPrompt($themeScores, $topRisks, $riskLevel);
    
    $payload = [
        'model' => $model,
        'prompt' => $prompt,
        'stream' => false,
        'temperature' => 0.7
    ];
    
    try {
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $ollamaUrl);
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
        curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 30);
        
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        
        if ($httpCode === 200) {
            $data = json_decode($response, true);
            return $data['response'] ?? null;
        }
    } catch (Exception $e) {
        // Fall back to template
    }
    
    return null;
}

/**
 * Build prompt for Ollama
 */
function buildPrompt($themeScores, $topRisks, $riskLevel) {
    $pwd = $themeScores['passwords'] ?? 0;
    $nav = $themeScores['navigation'] ?? 0;
    $email = $themeScores['emails'] ?? 0;
    $social = $themeScores['social'] ?? 0;
    $total = $pwd + $nav + $email + $social;
    
    // Build top risks section with actual priority order
    $risksSection = "";
    if (!empty($topRisks)) {
        $themeLabels = [
            'passwords' => 'Mots de passe',
            'navigation' => 'Navigation web',
            'emails' => 'Emails/Phishing',
            'social' => 'Réseaux sociaux'
        ];
        
        $themeMaxPoints = [
            'passwords' => 40,
            'navigation' => 30,
            'emails' => 20,
            'social' => 10
        ];
        
        for ($i = 0; $i < count($topRisks); $i++) {
            $risk = $topRisks[$i];
            $theme = $risk['theme'];
            $score = $risk['score'];
            $maxPoints = $themeMaxPoints[$theme] ?? 100;
            $percentage = round(($score / $maxPoints) * 100);
            $label = $themeLabels[$theme] ?? $theme;
            
            $risksSection .= "Priorité " . ($i + 1) . ": $label ($score/$maxPoints = $percentage% de risque)\n";
        }
    }
    
    return <<<PROMPT
Tu es "Coach Cyber", assistant pédagogique expert en cybersécurité.

**MISSION PÉDAGOGIQUE:**
Ton rôle est d'EXPLIQUER **pourquoi** c'est un risque, **comment** ça peut être exploité, et **quoi faire** pour se protéger. Ne sois pas technique - sois un coach bienveillant qui explique le danger réel.

**INSTRUCTIONS STRICTES DE FORMATAGE:**
- CHAQUE PRIORITÉ doit être séparée par une ligne vide
- Entre **Pourquoi**, **Danger réel**, et **Protéger**, utilise une nouvelle ligne
- Termine TOUJOURS par "Bonne chance! "
- Ne mets PAS de tirets ou puces - explique simplement

**STRUCTURES REQUISES POUR CHAQUE PRIORITÉ:**
Pour chaque risque, explique en 3 parties :
1. **Pourquoi c'est risqué :** Le mécanisme d'attaque simplifié (comment un pirate exploite cette faille)
2. **Le danger réel :** L'impact concret si ça se produit (données volées, compte piraté, etc.)
3. **Comment vous protéger :** Solutions CONCRÈTES et ACTIONNABLES (logiciels, techniques, bonnes pratiques spécifiques)

**Scores de l'utilisateur:**
- Mots de passe: $pwd/40 points
- Navigation: $nav/30 points
- Emails/Phishing: $email/20 points
- Réseaux sociaux: $social/10 points
- Score global: $total/100
- Profil de risque: $riskLevel

**PRIORITÉS À RESPECTER (SANS inventer de scores):**
$risksSection

**FORMAT RÉPONSE EXACT:**

Analysons votre profil de risque...

PRIORITÉ 1 - [THÈME TOP 1] ([POURCENTAGE]% de risque)
**Pourquoi c'est risqué :** [Explication simple du mécanisme d'attaque]
**Le danger réel :** [Impact concret si ça se produit]
**Comment vous protéger :** [3-4 solutions concrètes et spécifiques]

PRIORITÉ 2 - [THÈME TOP 2] ([POURCENTAGE]% de risque)
**Pourquoi c'est risqué :** [Explication simple]
**Le danger réel :** [Impact]
**Comment vous protéger :** [Solutions]

PRIORITÉ 3 - [THÈME TOP 3] ([POURCENTAGE]% de risque)
**Pourquoi c'est risqué :** [Explication simple]
**Le danger réel :** [Impact]
**Comment vous protéger :** [Solutions]

PRIORITÉ 4 - [THÈME TOP 4] ([POURCENTAGE]% de risque) (SI IL Y A 4 THÈMES)
**Pourquoi c'est risqué :** [Explication simple]
**Le danger réel :** [Impact]
**Comment vous protéger :** [Solutions]

✅ BON POINT - [THÈME AVEC MEILLEUR SCORE]
[Encouragement court et motivant]

Bonne chance! 

**RÈGLES ABSOLUES (NON-NÉGOCIABLES):**
- Ne change JAMAIS les scores fournis
- Ne fais JAMAIS d'hallucinations de données
- Base TES critiques UNIQUEMENT sur les scores reçus
- Utilise des exemples concrets et simples (pas de jargon technique compliqué)
- Adapte le ton : bienveillant mais honnête selon le risque
PROMPT;
}

/**
 * Generate adaptive summary based on risk profile
 */
function generateAdaptiveSummary($totalScore, $topRisks, $riskLevel) {
    if ($totalScore <= 33) {
        // Expert profile
        return "RÉSUMÉ - PROFIL EXPERT CONFIRMÉ\n" .
               "Vous maîtrisez parfaitement la cybersécurité. Toutes les zones sont au vert. " .
               "C'est un excellent résultat qui montre que vous avez intégré les bonnes pratiques. " .
               "Montrez l'exemple autour de vous!";
    } elseif ($totalScore <= 66) {
        // Moyen profile
        $focus1 = isset($topRisks[0]) ? strtolower($topRisks[0]['theme']) : "mots de passe";
        $focus2 = isset($topRisks[1]) ? strtolower($topRisks[1]['theme']) : "navigation";
        
        return "RÉSUMÉ - PROFIL EN PROGRESSION\n" .
               "Vous progressez bien dans votre apprentissage. Focalisez-vous sur les deux zones les plus importantes: " .
               ucfirst($focus1) . " et " . ucfirst($focus2) . ". " .
               "Petit à petit, vous renforcerez votre sécurité globale!";
    } else {
        // Imprudent profile - critical
        return "RÉSUMÉ - ACTION URGENTE REQUISE\n" .
               "Vous êtes actuellement EXTRÊMEMENT vulnérable. " .
               "VOUS DEVEZ AGIR AUJOURD'HUI, PAS DEMAIN! Commencez par le gestionnaire de mots de passe (Bitwarden) " .
               "et activez 2FA sur votre email - ce sont vos priorités absolues. " .
               "Suivez le plan d'action ci-dessus pour sécuriser vos comptes rapidement.";
    }
}

/**
 * Generate template synthesis as fallback
 * Respects the exact plan format with PRIORITÉ 1/2/3 structure
 */
function generateTemplateSynthesis($themeScores, $topRisks, $riskLevel) {
    $pwd = $themeScores['passwords'] ?? 0;
    $nav = $themeScores['navigation'] ?? 0;
    $email = $themeScores['emails'] ?? 0;
    $social = $themeScores['social'] ?? 0;
    $total = $pwd + $nav + $email + $social;
    
    // Theme labels and max points
    $themeLabels = [
        'passwords' => 'Mots de passe',
        'navigation' => 'Navigation web',
        'emails' => 'Emails & Phishing',
        'social' => 'Réseaux sociaux'
    ];
    
    $themeMaxPoints = [
        'passwords' => 40,
        'navigation' => 30,
        'emails' => 20,
        'social' => 10
    ];
    
    // Specific recommendations by theme with pedagogy focus
    $recommendations = [
        'passwords' => "**Pourquoi c'est risqué :** Un mot de passe faible peut être craqué en secondes par force brute. Les pirates testent d'abord des mots de passe courants (123456, password, qwerty).\n\n**Le danger réel :** Si un attaquant accède à votre email, il peut réinitialiser vos comptes bancaires, réseaux sociaux, etc.\n\n**Comment vous protéger :** 1) Utilisez un gestionnaire de mots de passe (Bitwarden, 1Password) qui génère des mots de passe aléatoires de 16+ caractères. 2) Activez la double authentification (2FA) sur tous vos comptes sensibles - même avec votre mot de passe, un attaquant ne pourra pas entrer sans votre téléphone.",
        'navigation' => "**Pourquoi c'est risqué :** Les attaquants créent des faux sites qui ressemblent à des vrais (phishing par faux HTTPS). Sans vérification, vous entrez vos identifiants sur un site contrôlé par un criminel.\n\n**Le danger réel :** Vos données sont interceptées en temps réel. Les pirates peuvent vendre vos mots de passe ou accéder à vos comptes.\n\n**Comment vous protéger :** 1) *Toujours* chercher le cadenas HTTPS vert à gauche de l'URL. 2) Ne pas donner de données sensibles sur HTTP (non chiffré). 3) Accepter *seulement* les cookies nécessaires (refuser le tracking). 4) Garder navigateur et extensions à jour (patches de sécurité).",
        'emails' => "**Pourquoi c'est risqué :** Les emails de phishing créent l'urgence (compte fermé, paiement échoué) pour vous faire cliquer sans réfléchir. Vous cliquez → malware ou faux site → vos données.\n\n**Le danger réel :** Accès à votre compte bancaire, vol d'identité, extorsion. Un clic suffit parfois.\n\n**Comment vous protéger :** 1) Vérifier l'adresse email de l'expéditeur (hover sur le nom pour voir l'URL réelle). 2) Ignorer les demandes d'urgence par email ('Cliquez ICI maintenant'). 3) Aller directement sur le site officiel via la barre d'adresse, jamais par lien. 4) Chercher les fautes de français/orthographe (signe d'arnaque).",
        'social' => "**Pourquoi c'est risqué :** Chaque photo, localisation, date de naissance partage crée votre profil public. Les attaquants construisent votre profil psychologique : cherchent vos numéros de sécurité sociale, adresse, hobbies → ingénierie sociale.\n\n**Le danger réel :** Vol d'identité, usurpation de compte, chantage, arnaques ciblées.\n\n**Comment vous protéger :** 1) Limiter la visibilité de vos posts (privé, amis uniquement). 2) Ne jamais partager : numéro de téléphone, adresse, date de naissance exacte. 3) Vérifier les demandes de connexion (compte de professionnel ?). 4) Désactiver la géolocalisation dans les photos."
    ];
    
    // Build priority sections
    $synthesis = "Analysons votre profil de risque...\n\n";
    
    // Top 4 priorities (ou moins si moins de themes)
    for ($i = 0; $i < min(4, count($topRisks)); $i++) {
        $risk = $topRisks[$i];
        $theme = $risk['theme'];
        $score = $risk['score'];
        $maxPoints = $themeMaxPoints[$theme] ?? 100;
        $percentage = round(($score / $maxPoints) * 100);
        $label = $themeLabels[$theme] ?? $theme;
        
        // Determine priority indicator color
        if ($percentage >= 67) {
            $indicator = "🔴";
        } elseif ($percentage >= 34) {
            $indicator = "🟡";
        } else {
            $indicator = "🟢";
        }
        
        $synthesis .= "$indicator PRIORITÉ " . ($i + 1) . " - " . strtoupper($label) . " (" . $percentage . "% de risque)\n";
        $synthesis .= $recommendations[$theme] ?? "À améliorer dans ce domaine.";
        $synthesis .= "\n\n";
    }
    
    // Find best score from ALL themes, not just top risks
    $bestTheme = null;
    $bestScore = PHP_INT_MAX;
    
    $themeMaxPoints = [
        'passwords' => 40,
        'navigation' => 30,
        'emails' => 20,
        'social' => 10
    ];
    
    foreach ($themeScores as $theme => $score) {
        if ($score < $bestScore) {
            $bestScore = $score;
            $bestTheme = $theme;
        }
    }
    
    if ($bestTheme) {
        $bestScore = $themeScores[$bestTheme];
        $bestMaxPoints = $themeMaxPoints[$bestTheme] ?? 100;
        $bestPercentage = round(($bestScore / $bestMaxPoints) * 100);
        $bestLabel = $themeLabels[$bestTheme] ?? $bestTheme;
        
        $synthesis .= "✅ BON POINT - " . strtoupper($bestLabel) . " (" . $bestPercentage . "% de risque)\n";
        
        // More nuanced messages based on actual risk percentage
        if ($bestPercentage <= 20) {
            $synthesis .= "Excellent! Vous maîtrisez très bien ce domaine. C'est clairement votre point fort !";
        } elseif ($bestPercentage <= 40) {
            $synthesis .= "C'est acceptable. Vous avez une bonne base, continuez à renforcer cette pratique.";
        } elseif ($bestPercentage <= 60) {
            $synthesis .= "Vous avez du risque à ce niveau. Renforcez rapidement vos pratiques dans ce domaine.";
        } else {
            $synthesis .= "Attention! Même votre meilleur domaine pose un risque important. Agissez vite!";
        }
    }
    
    // Add adaptive summary based on risk level
    $synthesis .= "\n\n";
    $synthesis .= generateAdaptiveSummary($total, $topRisks, $riskLevel);
    
    $synthesis .= "\n\nBonne chance dans votre apprentissage!";
    
    // Convert newlines to HTML line breaks for proper display
    return nl2br(htmlspecialchars($synthesis, ENT_QUOTES, 'UTF-8'));
}
?>
