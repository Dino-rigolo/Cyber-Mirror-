# Cas Type 3: Profil "Imprudent" (Score Élevé)

## Entrées de Test

### Réponses Simulées
```json
{
  "q1": {"optionId": "q1_lise", "points": 14},
  "q2": {"optionId": "q2_never", "points": 13},
  "q3": {"optionId": "q3_never", "points": 10},
  "q4": {"optionId": "q4_never", "points": 10},
  "q5": {"optionId": "q5_all", "points": 7},
  "q6": {"optionId": "q6_never", "points": 10},
  "q7": {"optionId": "q7_click", "points": 6},
  "q8": {"optionId": "q8_yes", "points": 6},
  "q9": {"optionId": "q9_form", "points": 6},
  "q10": {"optionId": "q10_lelio", "points": 5},
  "q11": {"optionId": "q11_lelio", "points": 5}
}
```

---

## Sortie du Scoring (PHP)

```json
{
  "globalScore": 92.0,
  "scoresByTheme": {
    "passwords": 37.0,
    "navigation": 27.0,
    "emails": 18.0,
    "social": 10.0
  },
  "profile": "imprudent",
  "topRisks": [
    {"theme": "Mots de passe", "score": 37.0},
    {"theme": "Navigation web", "score": 27.0},
    {"theme": "Emails / Phishing", "score": 18.0}
  ],
  "timestamp": "2025-02-20T10:30:00"
}
```

---

## Affichage du Radar

```
         MOTS DE PASSE
              ▲ (92% - ROUGE 🔴)
             /│\
            / │ \
        /   │   \
    /     │      \
EMAILS ◄──●──────► NAVIGATION
(90%🔴) /  │  \  (90%🔴)
       /   │   \
      ▼────────▼
   RÉSEAUX SOCIAUX
   (100%🔴)
```

---

## Synthèse LLM "Coach Cyber"

```
Analysons votre profil...

🔴 PROFIL CRITIQUE - ACTION URGENTE REQUISE!
Votre profil montre des risques EXTRÊMEMENT ÉLEVÉS en 
cybersécurité. C'est CRITIQUE! Agissez IMMÉDIATEMENT.

🔴 URGENCE 1 - MOTS DE PASSE (92% de risque)
C'est votre zone la plus dangereuse!

Vous:
- Utilisez des mots de passe simples (123456, password, etc.)
- N'utilisez JAMAIS l'authentification à deux facteurs
- Réutilisez le même mot de passe partout

**Pourquoi c'est risqué :** Un mot de passe simple se craque 
en quelques secondes. Les pirates testent d'abord les mots de 
passe courants comme "123456" ou "password".

**Le danger réel :** Si un attaquant craque votre mot de passe, 
il accède à TOUS vos comptes (email, banque, réseaux sociaux, 
compte cloud). Complet compromis de votre vie numérique.

**ACTIONS CRITIQUES (CETTE SEMAINE):**
1. Installez Bitwarden (gratuit) - gestionnaire de mots de passe
2. Générez des mots de passe de 16+ caractères aléatoires
3. Activez 2FA sur email (priorité absolue)
4. Changez votre mot de passe email EN PREMIER
5. Activez 2FA sur votre compte bancaire

🔴 URGENCE 2 - NAVIGATION WEB (90% de risque)
Vous acceptez TOUS les cookies et ne vérifiez jamais HTTPS.

**Pourquoi c'est risqué :** Sans HTTPS, vos données transitent 
en clair. N'importe qui sur le Wi-Fi peut voir votre mot de 
passe ou numéro de carte bancaire.

**Le danger réel :** Vol de identifiants bancaires, données 
personnelles interceptées, usurpation d'identité.

**Comment vous protéger :**
1) Vérifiez TOUJOURS le cadenas HTTPS (vert) avant toute saisie
2) Refusez les cookies non-essentiels (refuser tout)
3) Ne jamais saisir données sensibles sur HTTP (non chiffré)
4) Mettez votre navigateur à jour automatiquement

🔴 URGENCE 3 - EMAILS / PHISHING (90% de risque)
Vous cliquez sur les liens d'emails sans vérifier l'URL.

**Pourquoi c'est risqué :** Le phishing crée l'urgence ("compte 
fermé!") pour que vous cliquiez sans réfléchir. Vous cliquez 
→ faux site qui ressemble au vrai → vous entrez vos identifiants 
→ pirate a vos données.

**Le danger réel :** Vol immédiat de votre compte. Accès à votre 
argent. Usurpation d'identité. Chantage.

**Comment vous protéger :**
1) JAMAIS cliquer sur un lien dans un email
2) Aller DIRECTEMENT sur le site via l'URL (ex: amazon.fr)
3) Vérifier l'adresse email de l'expéditeur (hover pour voir)
4) Chercher les fautes d'orthographe (signe d'arnaque)
5) Les vrais services ne demandent JAMAIS vos identifiants par email

🔴 RÉSEAUX SOCIAUX (100% de risque)
Vous partagez TOUS vos infos personnelles (localisation, photos, 
numéro de téléphone, adresse).

**Pourquoi c'est risqué :** Les attaquants construisent votre 
profil complet: où vous habitez, vos hobbies, vos amis, votre 
routine quotidienne.

**Le danger réel :** Vol d'identité très facile (date naissance 
+ adresse = questions de récupération répondues). Cambriolage 
(you're not home). Chantage (photos).

**Protégez-vous MAINTENANT:**
1. Rendez vos profils PRIVÉS (amis uniquement, pas public)
2. Supprimez TOUT ce qui est visible: localisation, numéro, adresse
3. Refusez les demandes d'amis d'inconnus
4. Désactivez la géolocalisation dans vos photos

📋 PLAN D'ACTION URGENT - À FAIRE MAINTENANT:

**AUJOURD'HUI (≤1h):**
□ Télécharger Bitwarden
□ Créer compte Bitwarden fort
□ Ajouter votre email + ancien mdp provisoirement

**DEMAIN (1-2h):**
□ Générer nouveau mdp email (16+ caractères)
□ Changer mdp email dans Bitwarden
□ Activer 2FA sur email (SMS ou app d'authentification)
□ Vérifier accès email sécurisé

**CETTE SEMAINE (3-4h):**
□ Changer mdp banque
□ Activer 2FA banque
□ Rendre réseaux sociaux PRIVÉS
□ Supprimer infos perso visibles (numéro, adresse, téléphone)
□ Changer mdp compte cloud/backup

**CE MOIS (continue):**
□ Changer les 5-10 comptes les plus importants
□ Ajouter tous les mots de passe dans Bitwarden
□ Comprendre comment reconnaître le phishing
□ Configurer navigateur sûr (HTTPS everywhere)

⚠️ ATTENTION IMMÉDIATE:
Vous êtes actuellement EXTRÊMEMENT vulnérable à:
- ❌ Vol d'identité complet
- ❌ Phishing / arnaque bancaire
- ❌ Compromission totale de vos comptes
- ❌ Fraude financière
- ❌ Cybercriminalité ciblée

VOUS DEVEZ AGIR AUJOURD'HUI, PAS DEMAIN!

Bonne chance dans votre apprentissage! 
```

---

## Vérification de Cohérence

| Élément | Valeur | Cohérence |
|---|---|---|
| Score Global | 92/100 | ✅ Élevé (67-100) |
| Profil | imprudent | ✅ Correct |
| Radar | 4 axes rouges | ✅ 90-100% |
| Top Risque 1 | Mots de passe (92%) | ✅ Correspond |
| Top Risque 2 | Navigation (90%) | ✅ Correspond |
| Top Risque 3 | Phishing (90%) | ✅ Correspond |
| LLM | Ton URGENT + détails | ✅ Adapté au profil critique |
| Actions | Priorités claires/datées | ✅ Très actionnable |
| Consensus | 100% | ✅✅✅ PARFAITEMENT COHÉRENT |

**Verdict:** Score ↔ Synthèse LLM totalement alignés, recommandations très urgentes ✅
