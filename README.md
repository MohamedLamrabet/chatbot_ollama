# Chatbot local avec Ollama

Ce projet exécute un chatbot Flask qui utilise un modèle Ollama local. Il fonctionne sous Ubuntu et Windows 11, sans clé API ni fichier `.env`.

## Prérequis

Installez avant de commencer :

- [Ollama](https://ollama.com/download) ;
- Python 3 (avec `pip` et le module `venv`). Sous Windows, cochez **Add Python to PATH** pendant l'installation de Python.

Ouvrez ensuite un terminal dans le dossier du projet : Terminal sous Ubuntu, ou PowerShell sous Windows 11.

## 1. Vérifier qu'Ollama est démarré

Ollama démarre généralement automatiquement après son installation. Vérifiez que le serveur répond :

```bash
curl http://localhost:11434/api/tags
```

Sous PowerShell, utilisez `curl.exe` si `curl` est interprété comme une commande PowerShell :

```powershell
curl.exe http://localhost:11434/api/tags
```

S'il ne répond pas :

- **Ubuntu** : lancez `ollama serve` dans un terminal et laissez-le ouvert. Si le service fonctionne déjà, ne démarrez pas un deuxième serveur.
- **Windows 11** : ouvrez l'application Ollama depuis le menu Démarrer. Si besoin, ouvrez PowerShell et lancez `ollama serve`.

## 2. Télécharger le modèle

Dans un terminal :

```bash
ollama pull llama3.2
```

Le téléchargement nécessite une connexion Internet et de l'espace disque. Vérifiez les modèles installés avec `ollama list`. Pour utiliser un autre modèle installé, modifiez `MODEL` dans `app.py`.

## 3. Créer l'environnement Python et installer Flask

### Ubuntu

```bash
python3 -m venv venv
source venv/bin/activate
python -m pip install flask
```

Si `venv` est indisponible, installez-le avec `sudo apt install python3-venv`, puis relancez les commandes ci-dessus.

### Windows 11 (PowerShell)

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
py -m pip install flask
```

Si PowerShell refuse d'exécuter le script d'activation, exécutez une fois, pour votre compte uniquement :

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Fermez puis rouvrez PowerShell, activez à nouveau l'environnement et poursuivez. Si la commande `py` n'est pas disponible, remplacez-la par `python`.

Si l'environnement virtuel existe déjà, activez-le simplement avec la commande correspondant à votre système.

## 4. Lancer le chatbot

Avec l'environnement virtuel activé :

```bash
python app.py
```

Sous Windows, vous pouvez aussi utiliser :

```powershell
py app.py
```

Ouvrez [http://127.0.0.1:5000](http://127.0.0.1:5000) et posez une question. Le premier chargement du modèle peut prendre du temps. L'historique reste dans l'onglet du navigateur et disparaît à son rechargement.
