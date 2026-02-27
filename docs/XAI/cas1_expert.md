# 📊 Cas Type 1: Profil "Expert" (Score Faible)

## Entrées de Test

### Réponses Simulées
```json
{
  "q1": {"optionId": "q1_simone", "points": 0},
  "q2": {"optionId": "q2_regulierement", "points": 0},
  "q3": {"optionId": "q3_toujours", "points": 0},
  "q4": {"optionId": "q4_refuser", "points": 0},
  "q5": {"optionId": "q5_direct", "points": 0},
  "q6": {"optionId": "q6_non", "points": 0},
  "q7": {"optionId": "q7_simone", "points": 0}
}
```

---

## Sortie du Scoring (PHP)

```json
{
  "globalScore": 15.0,
  "scoresByTheme": {
    "mots_de_passe": 0,
    "navigation_web": 0,
    "phishing": 0,
    "reseaux_sociaux": 0
  },
  "profile": "expert",
  "topRisks": [
    {"theme": "Mots de passe", "score": 0},
    {"theme": "Navigation web", "score": 0},
    {"theme": "Emails / Phishing", "score": 0}
  ],
  "timestamp": "2026-02-05T10:00:00"
}
```

---

## Affichage du Radar

```
         MOTS DE PASSE
              ▲ (0% - VERT 🟢)
             /│\
            / │ \
        /   │   \
    /     │      \
EMAILS ◄──●──────► NAVIGATION
(0%🟢)  /  │  \   (0%🟢)
       /   │   \
      ▼────────▼
   RÉSEAUX SOCIAUX
   (0%🟢)
```

---

## Synthèse LLM "Coach Cyber"

```
Coucou! 👋 Analysons votre profil...

✅ PROFIL EXPERT CONFIRMÉ
Vous maîtrisez parfaitement la cybersécurité! Toutes les zones 
sont au vert. C'est un excellent résultat qui montre que vous 
avez intégré les bonnes pratiques.

🔐 MOTS DE PASSE (0% de risque)
Vous utilisez un gestionnaire de mots de passe avec 2FA activée. 
C'est la meilleure pratique! Continuez ainsi.

🌐 NAVIGATION WEB (0% de risque)
Vous vérifiez systématiquement HTTPS et contrôlez les cookies. 
Excellent réflexe de sécurité.

📩 EMAILS / PHISHING (0% de risque)
Vous ne cliquez jamais sur les liens de phishing et vérifiez 
les URL. C'est la bonne approche!

📱 RÉSEAUX SOCIAUX (0% de risque)
Vous ne partagez pratiquement rien de personnel. Protection 
maximale!

✅ CONCLUSION
Vous êtes un expert de la cybersécurité. Montrez l'exemple 
autour de vous! 🛡️

Bonne chance dans votre apprentissage! 🛡️
```

---

## Vérification de Cohérence

| Élément | Valeur | Cohérence |
|---|---|---|
| Score Global | 15/100 | ✅ Faible (0-33) |
| Profil | expert | ✅ Correct |
| Radar | 4 axes verts | ✅ Tous à 0% |
| LLM | Félicitations | ✅ Adapté au profil |
| Consensus | 100% | ✅✅✅ PARFAIT |

**Verdict:** Score ↔ Synthèse LLM parfaitement cohérents ✅
