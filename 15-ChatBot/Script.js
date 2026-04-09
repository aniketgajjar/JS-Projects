
  const chatBox = document.getElementById("chat-box");

  function sendMessage() {
    const input = document.getElementById("user-input");
    const message = input.value.trim();
    if (!message) return;

    // Show user message
    appendMessage("user", message);

    // Get bot response
    const botResponse = getBotReply(message.toLowerCase());
    setTimeout(() => {
      appendMessage("bot", botResponse);
    }, 500);

    input.value = "";
  }

  function appendMessage(sender, text) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("chat-message", sender);
    msgDiv.innerHTML = `<div class="message">${text}</div>`;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function getBotReply(msg) {
    // Basic replies (can be extended)
    const replies = {
      "hi": "Hello there!",
      "hello": "Hi! How can I help you?",
      "good morning": "Good morning! 😊",
      "good night": "Good night, sweet dreams! 🌙",
      "how are you": "I'm just a bot, but I'm doing great!",
      "bye": "Goodbye! Have a nice day!",
      "How are you?": "I'm fine!",

    };

    return replies[msg] || "Sorry, I didn't understand that.";
  }
