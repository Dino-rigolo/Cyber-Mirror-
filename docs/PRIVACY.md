# 🔒 Privacy by Design - Rapport Confidentiel

## Vue d'ensemble

**Cyber Mirror** est conçu selon les principes de **Privacy by Design**, garantissant la conformité RGPD et l'éthique totale du traitement des données.

---

## 1️⃣ Absence de Données Personnelles Réelles

### ✅ Données Fictives
- Aucune **nom, email, téléphone, adresse** collectée
- Aucune **donnée bancaire ou sensible** traitée
- Questionnaire basé sur des **profils simulés** (Simone, Bob, Lise, Lélio)
- Scénarios de **phishing fictifs** (pas d'emails réels interceptés)

### ✅ Réponses Anonymes
- Les utilisateurs répondent sur des **habitudes simulées**
- Aucune identification de l'utilisateur
- Pas de compte utilisateur ni de login
- Chaque session est **complètement indépendante**

---

## 2️⃣ Pas de Stockage Persistant

### ✅ Données Transientes
- Les réponses existent **uniquement en session** (RAM)
- **Aucune écriture en base de données**
- **Aucune cookie persistant** (session uniquement)
- Données supprimées à la fermeture du navigateur

### ✅ Flux de Données
```
Navigateur (JS)
    ↓
Réponses utilisateur (RAM)
    ↓
Backend PHP (calcul en mémoire)
    ↓
Résultats LLM (jamais stockés)
    ↓
Affichage & suppression
```

---

## 3️⃣ Traitement Entièrement Local

### ✅ Infrastructure Locale
- **Ollama (LLM) en conteneur Docker local**
  - Port: 11434 (localhost uniquement)
  - Pas d'API externe
  - Modèle auto-hébergé

- **PHP + Apache en conteneur Docker local**
  - Port: 8080 (localhost)
  - Calcul de scoring déterministe
  - Pas d'appels tiers

- **Base de données: Aucune**
  - Tout en mémoire
  - Pas de stockage persistant

### ✅ Zéro Appel Tiers
- ❌ Pas d'API Google Analytics
- ❌ Pas d'API OpenAI (option Ollama locale)
- ❌ Pas de CDN distant
- ❌ Pas de tracking commercial

---

## 4️⃣ Calcul Transparent & Explicable

### ✅ Moteur de Scoring (PHP)
- **Code source ouvert** et auditable
- **Déterministe** (même réponses = même scores)
- **Points fixes** (pas d'algorithme caché)
- **Formules explicites:**
  ```
  Score_theme = (Points_obtenus / Max_points) × Poids(%)
  Score_global = Somme_pondérée(tous_thèmes)
  ```

### ✅ Radar Visuel
- **Directement lié aux scores PHP**
- **Pas de "boîte noire"**
- **Utilisateur peut comprendre son profil**

---

## 5️⃣ IA Explicable (LLM)

### ✅ Prompt System Strict
- LLM reçoit **UNIQUEMENT les scores calculés**
  - Pas de données personnelles
  - Pas d'infos sensibles

- LLM doit **baser ses recommandations** sur les scores
  - Pas d'hallucinations
  - Pas d'inventions de données

- Sortie: **Synthèse pédagogique cohérente**
  - Alignée avec le scoring PHP
  - Vérifiable (case de "Coach Cyber")

### ✅ Exemple Flux LLM
```json
{
  "score_global": 72,
  "scores_par_theme": {
    "mots_de_passe": 0.8,
    "navigation": 0.5,
    "emails": 0.1,
    "reseaux_sociaux": 0.4
  },
  "top_risques": ["Emails", "Mots de passe", "Réseaux"],
  "profil": "imprudent"
}
// → LLM génère synthèse basée sur ÇA UNIQUEMENT
```

---

## 6️⃣ Conformité RGPD

### Articles Respectés
- **Art. 5**: Minimisation des données (aucune collectée)
- **Art. 6**: Pas de consentement nécessaire (données fictives)
- **Art. 23**: Privacy by Design (respect dès la conception)
- **Art. 32**: Sécurité (traitement local, chiffrement URL si HTTPS)

### Droits Utilisateurs
- ✅ **Droit d'accès**: Tableau de bord = résultats transparents
- ✅ **Droit à l'oubli**: Aucune donnée à supprimer (pas stockée)
- ✅ **Droit à la portabilité**: Export rapport JSON/TXT possible
- ✅ **Droit d'opposition**: Pas de tracking, pas d'opposition nécessaire

---

## 7️⃣ Justification des Choix Technologiques

### Pourquoi Ollama (local) plutôt qu'OpenAI?
| Critère | Ollama | OpenAI |
|---|---|---|
| Données vers l'extérieur | ❌ Non | ✅ Oui |
| RGPD 100% | ✅ Oui | ⚠️ Partial |
| Coût | ✅ Gratuit | ❌ Abonnement |
| Contrôle | ✅ Total | ❌ Non |

**Conclusion:** Ollama est préférable pour l'éthique et la conformité RGPD.

### Pourquoi PHP + Docker?
- ✅ Déterministe (pas de "boîte noire")
- ✅ Audit possible (code source)
- ✅ Léger et rapide
- ✅ Facile à containeriser

---

## 8️⃣ Mesures de Sécurité

### ✅ À l'Application
- Validation des inputs (JSON schema)
- Pas de SQL injection (pas de BD)
- Pas d'XSS (échappement HTML)
- CORS configuré strictement

### ✅ Au Conteneur
- Utilisateur non-root
- Volumes read-only si possible
- Network isolation (cyber-network)
- Healthcheck configuré

### ✅ Au Transport
- HTTPS recommandé (en production)
- Pas de données sensibles en logs

---

## 9️⃣ Cas d'Usage Auditables

### Profil "Expert" (Score Faible)
```
Entrée: Q1→Simone, Q2→Régulièrement, Q3→Toujours, ...
Scoring: Points faibles pour toutes Q
Score: ~20/100 (Expert)
Radar: Tous axes verts
LLM: "Excellent profil! Continuez..."
Vérification: LLM = Radar ✅ Cohérent
```

### Profil "Moyen" (Score Modéré)
```
Entrée: Mix Simone/Bob, réponses moyennes
Scoring: Points mixtes
Score: ~50/100 (Moyen)
Radar: Mix orange/vert
LLM: "Progresses sur zone X, attention zone Y"
Vérification: LLM = Radar ✅ Cohérent
```

### Profil "Imprudent" (Score Élevé)
```
Entrée: Q1→Lise, Q2→Jamais, Q3→Jamais, ...
Scoring: Points élevés
Score: ~80/100 (Imprudent)
Radar: Plusieurs axes rouges
LLM: "Priorités urgentes: Mots de passe, Phishing"
Vérification: LLM = Radar ✅ Cohérent
```

---

## 🔟 Conclusion

**Cyber Mirror** respecte strictement les principes de **Privacy by Design**:

1. ✅ **Aucune donnée réelle** collectée
2. ✅ **Pas de stockage** persistant
3. ✅ **Traitement 100% local** (Ollama)
4. ✅ **Scoring transparent** et déterministe
5. ✅ **IA explicable** (pas de hallucinations)
6. ✅ **Conforme RGPD** (Art. 5, 23, 32)

L'application peut être utilisée sans crainte de violation des données personnelles.

---

**Rapport validé:** ✅ Éthique, Transparent, RGPD-Compliant

*Date: 05/02/2026*
