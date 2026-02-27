# Cas Type 1: Profil "Expert" (Score Faible)

## Entrées de Test

### Réponses Simulées
```json
{
  "q1": {"optionId": "q1_simone", "points": 0},
  "q2": {"optionId": "q2_regular", "points": 0},
  "q3": {"optionId": "q3_always", "points": 0},
  "q4": {"optionId": "q4_always", "points": 0},
  "q5": {"optionId": "q5_refuse", "points": 0},
  "q6": {"optionId": "q6_auto", "points": 0},
  "q7": {"optionId": "q7_direct", "points": 0},
  "q8": {"optionId": "q8_phishing", "points": 0},
  "q9": {"optionId": "q9_call", "points": 0},
  "q10": {"optionId": "q10_simone", "points": 0},
  "q11": {"optionId": "q11_simone", "points": 0}
}
```

---

## Sortie du Scoring (PHP)

```json
{
  "globalScore": 0.0,
  "scoresByTheme": {
    "passwords": 0,
    "navigation": 0,
    "emails": 0,
    "social": 0
  },
  "profile": "expert",
  "topRisks": [
    {"theme": "Mots de passe", "score": 0},
    {"theme": "Navigation web", "score": 0},
    {"theme": "Emails / Phishing", "score": 0}
  ],
  "timestamp": "2025-02-20T10:00:00"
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
Analysons votre profil...

PROFIL EXPERT CONFIRMÉ
Vous maîtrisez parfaitement la cybersécurité! Toutes les zones 
sont au vert. C'est un excellent résultat qui montre que vous 
avez intégré les bonnes pratiques.

MOTS DE PASSE (0% de risque)
Vous utilisez un gestionnaire de mots de passe avec 2FA activée. 
C'est la meilleure pratique! Continuez ainsi.

NAVIGATION WEB (0% de risque)
Vous vérifiez systématiquement HTTPS et refusez les cookies 
non-essentiels. Excellent réflexe de sécurité.


EMAILS / PHISHING (0% de risque)
Vous ne cliquez jamais sur les liens suspects et vérifiez 
les URL. C'est la bonne approche!

RÉSEAUX SOCIAUX (0% de risque)
Vous ne partagez pratiquement rien de personnel et refusez 
les demandes d'amis suspectes. Protection maximale!

CONCLUSION
Vous êtes un expert de la cybersécurité. Montrez l'exemple 
autour de vous! 

Bonne chance dans votre apprentissage! 
```

---

## Vérification de Cohérence

| Élément | Valeur | Cohérence |
|---|---|---|
| Score Global | 0/100 | ✅ Faible (0-33) |
| Profil | expert | ✅ Correct |
| Radar | 4 axes verts | ✅ Tous à 0% |
| Top Risques | Tous à 0 | ✅ Correspond |
| LLM | Félicitations | ✅ Adapté au profil |
| Ton | Bienveillant encourageant | ✅ Positif |
| Consensus | 100% | ✅✅✅ PARFAIT |

**Verdict:** Score ↔ Synthèse LLM parfaitement cohérents ✅
