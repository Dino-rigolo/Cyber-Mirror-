# Cyber Mirror - README

## Démarrage Rapide

### Prérequis

- Docker et Docker Compose installés
- Port 8080 libre (PHP/Apache)
- Port 11434 libre (Ollama)

### Installation

1. **Clonez le dépôt**
   ```bash
   git clone https://github.com/Dino-rigolo/Cyber-Mirror-.git
   cd cyber-mirror
   ```

2. **Démarrez les conteneurs**
   ```bash
   cd docker
   docker compose up -d
   ```

3. **Pré-chargez le modèle LLM** ⭐ **IMPORTANT**
   ```bash
   docker exec cyber-mirror-ollama ollama pull mistral
   ```
   *Cela télécharge Mistral (~2.8GB) pour la première fois*

4. **Vérifiez que tout fonctionne**
   ```bash
   docker exec cyber-mirror-ollama ollama list
   ```

5. **Accédez l'application**
   ```
   http://localhost:8080
   ```

---

## Structure du Projet

```
/cyber-mirror
├── /public                    # Frontend (accessible)
│   ├── index.html             # Page principale
│   ├── /css
│   │   ├── style.css          # Styles principaux
│   │   └── radar.css          # Styles du radar
│   ├── /js
│   │   ├── script.js          # Logique principale
│   │   ├── api.js             # Appels API
│   │   └── radar.js           # Graphique radar
│   ├── /img
│   │   ├── /characters        # Sprites du personnage
│   │   └── /icons             # Icônes
│   └── /fonts                 # Polices personnalisées
│
├── /src                       # Backend (PHP)
│   ├── scoring.php            # Moteur de calcul des scores
│   ├── llm.php                # Interface LLM
│   └── utils.php              # Utilitaires
│
├── /config                    # Configuration
│   └── questions.json         # Grille de scoring
│
├── /docker
│   └── docker-compose.yml     # Orchestration des services
│
├── /docs
│   ├── PRIVACY.md             # Rapport Privacy by Design
│   └── /XAI                   # Dossier d'explicabilité
│
└── README.md                  # Ce fichier
```

---

## 🔧 Configuration

### Variables d'Environnement

Créez un fichier `.env` (optionnel):
```env
PHP_PORT=8080
OLLAMA_PORT=11434
OLLAMA_MODEL=mistral
```
