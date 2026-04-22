document.addEventListener("DOMContentLoaded", () => {
 const userInput = document.getElementById("user-input");
 const sendBtn = document.getElementById("send-btn");
 const chatbotMessages = document.querySelector(".chatbot-messages");

 const botResponses = {
 "hello": "Hi there! How can I help you today?",
 "how are you": "I'm just a bot, but I'm doing great! Thanks for asking.",
 "what is your name": "You can call me Practice Bot.",
 "bye": "Goodbye! Have a great day.",
 "default": "I'm not sure how to respond to that. Can you ask me something else?"
 };

 const sendMessage = () => {
 const userMessage = userInput.value.toLowerCase();
 if (userMessage.trim() === "") return;

 appendMessage(userMessage, "user-message");
 userInput.value = "";

 setTimeout(() => {
 const botMessage = getBotResponse(userMessage);
 appendMessage(botMessage, "bot-message");
 }, 500);
 };

 const getBotResponse = (userMessage) => {
 if (botResponses[userMessage]) {
 return botResponses[userMessage];
 } else {
 return botResponses["default"];
 }
 };

 const appendMessage = (message, className) => {
 const messageDiv = document.createElement("div");
 messageDiv.classList.add("message", className);
 messageDiv.textContent = message;
 chatbotMessages.appendChild(messageDiv);
 chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
 };

 sendBtn.addEventListener("click", sendMessage);
 userInput.addEventListener("keypress", (e) => {
 if (e.key === "Enter") {
 sendMessage();
 }
 });
});