# Chatbot local avec Ollama

## 1. Démarrer Ollama

Vérifiez si le serveur répond :

```bash
curl http://localhost:11434/api/tags
```

S'il ne répond pas, lancez `ollama serve` dans un terminal et laissez-le ouvert. Si le service fonctionne déjà, il est inutile de lancer un second serveur.

## 2. Télécharger le modèle

Dans un autre terminal :

```bash
ollama pull llama3.2
```

Le téléchargement nécessite une connexion Internet et de l'espace disque. Vérifiez les modèles installés avec `ollama list`. Pour choisir un autre modèle installé, modifiez `MODEL` dans `app.py`.

## 3. Installer Flask

Depuis le dossier du projet :

```bash
python3 -m venv venv
source venv/bin/activate
python -m pip install flask
```

Si l'environnement virtuel existe déjà, activez-le simplement avec la deuxième commande.

## 4. Lancer le chatbot

```bash
python app.py
```

Ouvrez http://127.0.0.1:5000 et posez une question. Le premier chargement du modèle peut prendre du temps. L'historique reste dans l'onglet du navigateur et disparaît à son rechargement.

Le modèle local ne nécessite aucune clé API ni fichier de configuration `.env`.
