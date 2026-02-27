# 🛡️ Cyber Mirror - Application de Sensibilisation à la Cybersécurité

## 📋 Vue d'ensemble

Une application interactive française évaluant le profil de risque cybersécurité des utilisateurs via 11 questions réparties sur 4 thématiques.

**Système de notation:** 0-100 points directs (sans normalisation)
- 🔐 Mots de passe: 40 points max
- 🌐 Navigation sécurisée: 30 points max  
- 📧 Phishing & Emails: 20 points max
- 👥 Réseaux sociaux: 10 points max

## 🚀 Démarrage rapide

### Avec Docker Compose
```bash
docker-compose -f docker/docker-compose.yml up
# Accédez à http://localhost/public
```

### Sans Docker (PHP local)
```bash
php -S localhost:8000 -t public/
# Accédez à http://localhost:8000
```

## 📁 Structure du projet

```
.
├── config/
│   └── questions.json          # 11 questions + metadata
├── public/
│   ├── index.html              # Interface principale
│   ├── css/
│   │   └── style.css           # Styles complets
│   └── js/
│       ├── script.js           # Logique questionnaire
│       ├── character-animator.js # Animation personnage
│       ├── radar.js            # Graphique radar
│       └── api.js              # Communication backend
├── src/
│   ├── scoring.php             # Calcul des scores (0-100)
│   ├── llm.php                 # Synthèse avec Ollama/fallback
│   └── utils.php               # Utilitaires
└── docker/
    └── docker-compose.yml      # Configuration Docker
```

## 🧩 Architecture

### Frontend
- **HTML/CSS/JavaScript** vanilla (aucune dépendance frontend)
- Charge dynamiquement les questions depuis `config/questions.json`
- Rendu des 3 formats : profils, sliders, scénarios
- Animation personnage avec émojis

### Backend PHP
- **scoring.php**: Calcul direct 0-100 (40+30+20+10)
- **llm.php**: Génération synthèse avec Ollama (fallback template)
- Architecture **stateless** (pas de session)

### Données
- **questions.json**: Source unique de vérité
  - 11 questions avec ID 1-11
  - Réponses avec points
  - Metadata thématique et seuils

## 📊 Flux utilisateur

1. **Phase 1 - Questions (11)**
   - Affichage séquentiel
   - 3 formats réponse: profils, sliders, scénarios
   - Barre progression
   - Navigation Précédent/Suivant

2. **Phase 2 - Résultats**
   - Score global 0-100
   - Scores par thème
   - Graphique radar 4 axes
   - Synthèse personnalisée LLM

## 🛠️ Développement

### Ajouter une question
1. Éditer `config/questions.json`
2. Ajouter objet question avec structure:
```json
{
  "id": 12,
  "theme": "passwords",
  "format": "profile|slider|scenario",
  "title": "...",
  "description": "...",
  "maxPoints": 15,
  "answers": [...]
}
```

### Formats réponse

**Profile** (boutons avec description)
- Idéal pour: choix de comportements types
- Exemple: Type de gestion de mots de passe

**Slider** (curseur + labels)
- Idéal pour: fréquence, intensité
- Exemple: Fréquence changement mot de passe

**Scenario** (multiple choice)
- Idéal pour: situations de phishing
- Exemple: Réaction face à email suspect

## 🔒 RGPD & Sécurité

- ✅ Zéro données persistées (stateless)
- ✅ Zéro API externe
- ✅ Docker local + Ollama local
- ✅ Données de test fictives
- ✅ HTTPS recommandé en production

## 📈 Scoring détaillé

### Calcul direct (pas de normalisation)
```
Score Global = Sum(points réponses)
             = 0-100 (toujours direct)
```

### Risk Level
- 🟢 **Low (0-33):** Bon profil
- 🟡 **Moderate (34-66):** À améliorer
- 🔴 **High (67-100):** Très risqué

### Top Risks
- Les 3 thèmes avec scores les plus élevés

## 🤖 Intégration LLM

### Avec Ollama
```bash
docker pull mistral  # ou llama2, llama3
ollama serve
```
LLM.php appellera l'API Ollama pour synthèse personnalisée.

### Sans Ollama
LLM.php servira synthèse template basée sur scores.

## 📝 Configuration Ollama

**Variables d'environnement (.env ou docker-compose)**
```
OLLAMA_URL=http://ollama:11434/api/generate
OLLAMA_MODEL=mistral
```

## 🧪 Tests

### Vérifier le chargement des questions
```javascript
fetch('/config/questions.json').then(r => r.json()).then(d => console.log(d.questions.length))
```

### Tester le scoring
```bash
curl -X POST http://localhost:8000/src/scoring.php \
  -H "Content-Type: application/json" \
  -d '{"answers":{"1":{"points":10},"2":{"points":5}}}'
```

## 🐛 Troubleshooting

| Problème | Solution |
|----------|----------|
| Questions ne chargent pas | Vérifier path `/config/questions.json` (absolu) |
| Scoring.php 404 | Vérifier chemin `/src/scoring.php` |
| LLM ne répond pas | Vérifier Ollama est lancé sur port 11434 |
| Styles ne s'appliquent pas | Vérifier `/css/style.css` chemin absolu |
| Radar ne s'affiche pas | Vérifier Canvas ID `radar-canvas` existe |

## 📞 Support

- **Issues:** Voir les détails dans la console navigateur (F12)
- **Logs PHP:** Vérifier erreurs avec `tail -f /var/log/php-fpm.log`
- **Logs Ollama:** `docker logs ollama`

---

**Version:** 1.0  
**Langage:** FR  
**Licence:** Projet pédagogique MMI3 S6
