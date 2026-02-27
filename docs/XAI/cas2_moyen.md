# Cas Type 2: Profil "Moyen" (Score Modéré)

## Entrées de Test

### Réponses Simulées
```json
{
  "q1": {"optionId": "q1_bob", "points": 7},
  "q2": {"optionId": "q2_sometimes", "points": 4},
  "q3": {"optionId": "q3_sometimes", "points": 5},
  "q4": {"optionId": "q4_often", "points": 3},
  "q5": {"optionId": "q5_custom", "points": 3},
  "q6": {"optionId": "q6_often", "points": 2},
  "q7": {"optionId": "q7_direct", "points": 0},
  "q8": {"optionId": "q8_maybe", "points": 3},
  "q9": {"optionId": "q9_verify", "points": 2},
  "q10": {"optionId": "q10_bob", "points": 2},
  "q11": {"optionId": "q11_bob", "points": 1}
}
```

---

## Sortie du Scoring (PHP)

```json
{
  "globalScore": 45.7,
  "scoresByTheme": {
    "passwords": 16.0,
    "navigation": 12.0,
    "emails": 5.0,
    "social": 3.0
  },
  "profile": "moyen",
  "topRisks": [
    {"theme": "Mots de passe", "score": 16.0},
    {"theme": "Navigation web", "score": 12.0},
    {"theme": "Emails / Phishing", "score": 5.0}
  ],
  "timestamp": "2025-02-20T10:15:00"
}
```

---

## Affichage du Radar

```
         MOTS DE PASSE
              ▲ (40% - ORANGE 🟡)
             /│\
            / │ \
        /   │   \
    /     │      \
EMAILS ◄──●──────► NAVIGATION
(25%🟡) /  │  \   (40%🟡)
       /   │   \
      ▼────────▼
   RÉSEAUX SOCIAUX
   (30%🟢)
```

---

## Synthèse LLM "Coach Cyber"

```
Analysons votre profil de risque...

🟡 PROFIL MODÉRÉ - EN PROGRESSION
Vous avez une bonne conscience de la sécurité mais il y a 
des points à améliorer. Vous êtes sur la bonne voie!

**Pourquoi c'est risqué :** Vous utilisez le même mot de passe 
sur plusieurs sites. Si un site se fait pirater, les attaquants 
peuvent accéder à TOUS vos comptes avec ce mot de passe.

**Le danger réel :** Accès à votre email, compte bancaire, 
réseaux sociaux - tout lié par un seul mot de passe faible.

**Comment vous protéger :** 
1) Installez un gestionnaire de mots de passe (Bitwarden gratuit)
2) Créez des mots de passe uniques de 16+ caractères
3) Activez 2FA sur email et compte bancaire

🟡 PRIORITÉ 2 - NAVIGATION WEB (40% de risque)
Vous vérifiez souvent HTTPS mais acceptez encore des cookies 
de tracking.

**Pourquoi c'est risqué :** Les cookies suivent votre navigation 
et construisent un profil publicitaire de vos habitudes.

**Le danger réel :** Vos données de navigation vendues à 
des entreprises publicitaires.

**Comment vous protéger :** 
1) Refusez systématiquement les cookies non-essentiels
2) Vérifiez HTTPS avant chaque transaction importante
3) Utilisez les paramètres de confidentialité de votre navigateur

🟢 BON POINT - RÉSEAUX SOCIAUX (30% de risque)
Vous êtes prudent sur ce que vous partagez. Continuez!

 RÉSUMÉ
Vous progressez bien. Focalisez-vous sur les mots de passe 
(gestionnaire) et les cookies (refuser non-essentiels).

Bonne chance dans votre apprentissage!
```

---

## Vérification de Cohérence

| Élément | Valeur | Cohérence |
|---|---|---|
| Score Global | 45.7/100 | ✅ Modéré (34-66) |
| Profil | moyen | ✅ Correct |
| Radar | Mix orange/vert | ✅ 25-40% |
| Top Risque 1 | Mots de passe (16/40) | ✅ Correspond |
| Top Risque 2 | Navigation (12/30) | ✅ Correspond |
| LLM | Recommandations ciblées | ✅ Basées sur scores |
| Ton | Bienveillant et constructif | ✅ Encourageant |
| Consensus | 100% | ✅✅✅ COHÉRENT |

**Verdict:** Score ↔ Synthèse LLM cohérents et pertinents ✅
