
//Chat elements
const chatForm = document.querySelector(".chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector(".chat-messages");
const chatStatus = document.querySelector(".chat-status");
const typingIndicator = document.querySelector(".typing-indicator");

// Generate a response based on keywords
function getBotResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("delivery")) {
        return "FRAM focuses on home delivery from local farms.";
    }

    if (text.includes("products") || text.includes("produce")) {
        return "Explore our seasonal selection on the Products page.";
    }

    if (text.includes("price")) {
        return "You can find product prices on our Products page.";
    }

    if (text.includes("sustainability")) {
        return "FRAM focuses on seasonal produce and sustainable practices.";
    }

    if (text.includes("farm")) {
        return "Visit the Products page to explore our farm map.";
    }

    return "I can help you with products, prices, delivery, farms and sustainability.";
}


// Display a message in the chat window
function addMessage(message, sender) {
    const messageContainer = document.createElement("div");
    messageContainer.classList.add(`${sender}-message`);

    const messageText = document.createElement("p");
    messageText.textContent = message;

    if (sender === "bot") {
        const botName = document.createElement("span");
        botName.classList.add("bot-name");
        botName.textContent = "FRAM";
        messageContainer.appendChild(botName);
    }

    messageContainer.appendChild(messageText);
    chatMessages.appendChild(messageContainer);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

//Handle chat form submission
chatForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (message === "") {
        chatStatus.textContent = "Please enter a message.";
        return;
    }

    addMessage(message, "user");

    chatForm.reset();

    const sendButton = chatForm.querySelector("button");
    sendButton.disabled = true;

    typingIndicator.hidden = false;

    chatStatus.classList.add("visually-hidden");
    chatStatus.textContent = "FRAM is typing...";

    setTimeout(() => {
        try {
            const response = getBotResponse(message);

            chatStatus.textContent = ""; 
            addMessage(response, "bot");

        } catch (error) {
            chatStatus.textContent =
                "Unable to respond. Please try again.";

            console.error(error);

        } finally {
            typingIndicator.hidden = true;
            chatStatus.classList.remove("visually-hidden");

            sendButton.disabled = false;
            chatInput.focus();
        }
    }, 1500);
});