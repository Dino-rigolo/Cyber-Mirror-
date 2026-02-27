# 📊 Cas Type 3: Profil "Imprudent" (Score Élevé)

## Entrées de Test

### Réponses Simulées
```json
{
  "q1": {"optionId": "q1_lise", "points": 10},
  "q2": {"optionId": "q2_jamais", "points": 10},
  "q3": {"optionId": "q3_jamais", "points": 10},
  "q4": {"optionId": "q4_tout_accepter", "points": 7},
  "q5": {"optionId": "q5_cliquer", "points": 8},
  "q6": {"optionId": "q6_oui", "points": 8},
  "q7": {"optionId": "q7_lelio", "points": 10}
}
```

---

## Sortie du Scoring (PHP)

```json
{
  "globalScore": 82.8,
  "scoresByTheme": {
    "mots_de_passe": 100.0,
    "navigation_web": 85.0,
    "phishing": 100.0,
    "reseaux_sociaux": 100.0
  },
  "profile": "imprudent",
  "topRisks": [
    {"theme": "Mots de passe", "score": 100.0},
    {"theme": "Emails / Phishing", "score": 100.0},
    {"theme": "Réseaux sociaux", "score": 100.0}
  ],
  "timestamp": "2026-02-05T10:30:00"
}
```

---

## Affichage du Radar

```
         MOTS DE PASSE
              ▲ (100% - ROUGE 🔴)
             /│\
            / │ \
        /   │   \
    /     │      \
EMAILS ◄──●──────► NAVIGATION
(100%🔴)/  │  \  (85%🔴)
       /   │   \
      ▼────────▼
   RÉSEAUX SOCIAUX
   (100%🔴)
```

---

## Synthèse LLM "Coach Cyber"

```
Coucou! 👋 Analysons votre profil...

🔴 PROFIL CRITIQUE - ACTION URGENTE REQUISE!
Votre profil montre des risques très élevés en cybersécurité.
C'est critique! Voici les priorités absolues à traiter 
IMMÉDIATEMENT.

🔴 URGENCE 1 - MOTS DE PASSE (100% de risque)
C'est votre zone la plus dangereuse!
Vous:
- Utilisez des mots de passe simples (123456, etc.)
- N'utilisez JAMAIS l'authentification à deux facteurs
- Réutilisez les mots de passe sur plusieurs sites

ACTIONS CRITIQUES (CETTE SEMAINE):
1. Installez un gestionnaire de mots de passe (Bitwarden, 1Password)
2. Créez des mots de passe uniques pour chaque compte
3. Activez 2FA sur email, banque, réseaux sociaux
4. Changez votre mot de passe email EN PRIORITÉ

🔴 URGENCE 2 - EMAILS / PHISHING (100% de risque)
Vous êtes très vulnérable au phishing!
Vous:
- Cliquez sur les liens des emails sans vérifier l'URL
- Croyez les emails provenant de services connus
- Répondez aux emails suspects avec vos identifiants

RÈGLES À APPLIQUER:
1. JAMAIS cliquer directement sur un lien d'email
2. Toujours aller sur le site directement via votre navigateur
3. Vérifier l'URL avant de saisir un mot de passe
4. Les vrais services ne demandent jamais vos identifiants par email

🔴 URGENCE 3 - RÉSEAUX SOCIAUX (100% de risque)
Vous partagez beaucoup trop d'infos personnelles!
Vous exposez:
- Votre localisation
- Votre numéro de téléphone
- Votre historique personnel
- Vos photos

PROTÉGEZ-VOUS MAINTENANT:
1. Rendre vos profils PRIVÉS (amis uniquement)
2. Supprimer les infos personnelles visibles
3. Limiter qui peut voir vos publications
4. Ne jamais partager votre numéro ou adresse

🟡 ZONE FAIBLE - NAVIGATION WEB (85% de risque)
Vous acceptez tous les cookies sans les vérifier.
C'est du tracking. Configurez:
- Vérification du HTTPS: systématique
- Cookies: refuser les non-essentiels
- Paramètres de confidentialité: maximum

📋 PLAN D'ACTION URGENT:

JOUR 1:
□ Installer un gestionnaire de mots de passe
□ Créer un mot de passe FORT pour email
□ Activer 2FA sur email

SEMAINE 1:
□ Changer tous les mots de passe importants
□ Activer 2FA sur banque, comptes critiques
□ Rendre réseaux sociaux PRIVÉS

MOIS 1:
□ Nettoyer les infos perso des réseaux sociaux
□ Comprendre le phishing
□ Configurer navigation sécurisée

⚠️ ATTENTION IMPORTANTE:
Vous êtes actuellement très vulnérable à:
- Vol d'identité
- Phishing/escroqueries
- Vol de comptes
- Compromission bancaire

Prenez ces étapes MAINTENANT!

Bonne chance dans votre apprentissage! 🛡️
```

---

## Vérification de Cohérence

| Élément | Valeur | Cohérence |
|---|---|---|
| Score Global | 82.8/100 | ✅ Élevé (67-100) |
| Profil | imprudent | ✅ Correct |
| Radar | 4 axes rouges | ✅ 85-100% partout |
| Top Risque 1 | Mots de passe (100%) | ✅ Correspond |
| Top Risque 2 | Phishing (100%) | ✅ Correspond |
| Top Risque 3 | Réseaux sociaux (100%) | ✅ Correspond |
| LLM | Ton d'urgence + recommandations | ✅ Adapté au profil critique |
| Priorités LLM | Alignées aux scores | ✅ URGENT sur 100% |
| Consensus | 100% | ✅✅✅ PARFAITEMENT COHÉRENT |

**Verdict:** Score ↔ Synthèse LLM totalement alignés, recommandations prioritaires parfaites ✅
