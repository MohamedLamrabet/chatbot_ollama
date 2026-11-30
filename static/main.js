const messageInput = document.getElementById("chat");
const sendBtn = document.getElementById("btn");
const messages = document.getElementById("messages");

const converter = new showdown.Converter();
const conversation = [];

function addMessage(message, type) {
    const div = document.createElement("div");

    div.className = `message ${type}`;

    if (type === "bot") {
        div.innerHTML = converter.makeHtml(message);
    } else {
        div.textContent = message;
    }

    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

async function chatOllama() {
    const message = messageInput.value.trim();

    if (!message) {
        return;
    }

    addMessage(message, "user");
    messageInput.value = "";
    conversation.push({ role: "user", content: message });
    sendBtn.disabled = true;
    messageInput.disabled = true;

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: conversation
            })
        });

        const data = await response.json();

        if (data.error) {
            conversation.pop();
            addMessage(data.error, "bot");
            return;
        }

        conversation.push({ role: "assistant", content: data.response });
        addMessage(data.response, "bot");

    } catch (error) {
        conversation.pop();
        addMessage("Une erreur s’est produite. Veuillez réessayer.", "bot");

        console.error(error);
    } finally {
        sendBtn.disabled = false;
        messageInput.disabled = false;
        messageInput.focus();
    }
}

sendBtn.addEventListener("click", chatOllama);

messageInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        chatOllama();
    }
});
