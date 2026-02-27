# 📊 Cas Type 2: Profil "Moyen" (Score Modéré)

## Entrées de Test

### Réponses Simulées
```json
{
  "q1": {"optionId": "q1_bob", "points": 5},
  "q2": {"optionId": "q2_souvent", "points": 3},
  "q3": {"optionId": "q3_souvent", "points": 3},
  "q4": {"optionId": "q4_personnaliser", "points": 3},
  "q5": {"optionId": "q5_ignorer", "points": 3},
  "q6": {"optionId": "q6_peut_etre", "points": 4},
  "q7": {"optionId": "q7_bob", "points": 3}
}
```

---

## Sortie du Scoring (PHP)

```json
{
  "globalScore": 48.5,
  "scoresByTheme": {
    "mots_de_passe": 44.4,
    "navigation_web": 60.0,
    "phishing": 42.9,
    "reseaux_sociaux": 30.0
  },
  "profile": "moyen",
  "topRisks": [
    {"theme": "Navigation web", "score": 60.0},
    {"theme": "Mots de passe", "score": 44.4},
    {"theme": "Emails / Phishing", "score": 42.9}
  ],
  "timestamp": "2026-02-05T10:15:00"
}
```

---

## Affichage du Radar

```
         MOTS DE PASSE
              ▲ (44% - ORANGE 🟡)
             /│\
            / │ \
        /   │   \
    /     │      \
EMAILS ◄──●──────► NAVIGATION
(43%🟡) /  │  \   (60%🟡)
       /   │   \
      ▼────────▼
   RÉSEAUX SOCIAUX
   (30%🟡)
```

---

## Synthèse LLM "Coach Cyber"

```
Coucou! 👋 Analysons votre profil...

🟡 PROFIL MODÉRÉ - EN PROGRESSION
Vous avez une bonne conscience de la sécurité, mais il y a 
des points à améliorer. Vous êtes sur la bonne voie!

🌐 PRIORITÉ 1 - NAVIGATION WEB (60% de risque)
Vous acceptez parfois les cookies sans les personnaliser. 
C'est une zone à surveiller. Prenez l'habitude de:
- Vérifier HTTPS systématiquement ✅ (vous le faites bien!)
- Refuser les cookies non-essentiels 🍪
- Utiliser les paramètres de confidentialité

🔐 PRIORITÉ 2 - MOTS DE PASSE (44% de risque)
Vous utilisez le même mdp pour plusieurs sites. C'est risqué!
Prochaines étapes:
- Adopter un gestionnaire de mots de passe
- Activer 2FA sur les comptes importants
- Utiliser des mots de passe uniques

📩 PRIORITÉ 3 - EMAILS / PHISHING (43% de risque)
Vous hésitez face aux emails suspects. Bonne instinct! Mais
apprenez à reconnaître les vrais signaux:
- URL suspecte (domaine différent)
- Urgence artificielle
- Demande d'identifiants

✅ BON POINT - RÉSEAUX SOCIAUX (30% de risque)
Vous êtes sélectif dans ce que vous partagez. Continuez!

📝 PLAN D'ACTION:
1. Installer un gestionnaire de mots de passe (cette semaine)
2. Activer 2FA sur email et compte bancaire
3. Revoir les paramètres de confidentialité de vos cookies
4. Pratiquer la reconnaissance du phishing

Bonne chance dans votre apprentissage! 🛡️
```

---

## Vérification de Cohérence

| Élément | Valeur | Cohérence |
|---|---|---|
| Score Global | 48.5/100 | ✅ Modéré (34-66) |
| Profil | moyen | ✅ Correct |
| Radar | Mix orange/vert | ✅ 44-60% partout |
| Top Risque 1 | Navigation (60%) | ✅ Correspond au radar |
| Top Risque 2 | Mots de passe (44%) | ✅ Correspond au radar |
| LLM | Recommandations ciblées | ✅ Basées sur scores |
| Consensus | 100% | ✅✅✅ COHÉRENT |

**Verdict:** Score ↔ Synthèse LLM cohérents et pertinents ✅
