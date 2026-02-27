# Rapport Privacy by Design – Cyber Mirror

## 1. Minimisation des données (Art. 5 RGPD)

L'application ne collecte aucune donnée personnelle réelle.

Le questionnaire repose uniquement sur des profils fictifs et des scénarios simulés.

Aucun nom, email, adresse IP, donnée bancaire ou identifiant n'est stocké.

Les réponses utilisateurs sont anonymes et ne permettent aucune identification.

## 2. Absence de stockage (Art. 25 – Protection dès la conception)

Les données sont traitées uniquement en mémoire (RAM) pendant la session active.

Aucune base de données n'est utilisée.

Aucun cookie persistant ni tracking tiers n'est présent.

Les données sont supprimées automatiquement à la fermeture du navigateur.

## 3. Traitement local et sécurisation (Art. 32)

L'architecture repose sur :

- PHP en conteneur Docker local
- LLM exécuté via Ollama en local
- Aucune transmission vers une API externe

Les résultats envoyés au LLM sont anonymisés (scores agrégés uniquement).

Aucune donnée personnelle n'est transmise.

## 4. Explicabilité et transparence

Le scoring est déterministe et auditable.

Le modèle d'IA génère une synthèse uniquement à partir des scores fournis.

Le système reste explicable et vérifiable.

## Conclusion

Cyber Mirror respecte les principes de Privacy by Design :

- Minimisation des données
- Absence de stockage
- Traitement local
- Transparence algorithmique

L'application est conforme aux exigences du RGPD dans le cadre de son périmètre fonctionnel.
