#!/bin/bash
# Entrypoint script for Ollama container
# Démarre Ollama et télécharge automatiquement le modèle Mistral

echo "Démarrage d'Ollama..."

# Démarre Ollama en arrière-plan
ollama serve &
OLLAMA_PID=$!

# Attend que Ollama soit prêt
echo "Attente du démarrage d'Ollama (5 secondes)..."
sleep 5

# Vérifie si le modèle est déjà installé
echo "Vérification des modèles..."
if ! ollama list | grep -q "mistral"; then
  echo "Téléchargement du modèle Mistral (~4GB)..."
  ollama pull mistral
  echo "✅ Modèle Mistral téléchargé avec succès!"
else
  echo "✅ Modèle Mistral déjà installé"
fi

# Garde le processus Ollama actif
echo "🟢 Ollama est prêt et en fonctionnement"
wait $OLLAMA_PID
