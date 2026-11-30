import json
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
MODEL = "llama3.2"
OLLAMA_URL = "http://127.0.0.1:11434/api/chat"


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chatbot():
    data = request.get_json(silent=True) or {}
    messages = data.get("messages")
    if not isinstance(messages, list) or not messages or any(
        not isinstance(item, dict) or item.get("role") not in ("user", "assistant")
        or not isinstance(item.get("content"), str) or not item["content"].strip()
        for item in messages
    ):
        return jsonify({"error": "La conversation est invalide."}), 400
    payload = json.dumps({"model": MODEL, "messages": messages, "stream": False}).encode()
    ollama_request = Request(OLLAMA_URL, data=payload, headers={"Content-Type": "application/json"})
    try:
        with urlopen(ollama_request, timeout=300) as response:
            result = json.load(response)
        return jsonify({"response": result["message"]["content"]})
    except HTTPError as error:
        return jsonify({"error": f"Erreur Ollama ({error.code}). Vérifiez que le modèle {MODEL} est installé."}), 502
    except (URLError, TimeoutError):
        return jsonify({"error": "Impossible de joindre Ollama. Vérifiez que le serveur est démarré."}), 502
    except (ValueError, KeyError):
        return jsonify({"error": "Réponse invalide d’Ollama."}), 502


if __name__ == "__main__":
    app.run(debug=True)
