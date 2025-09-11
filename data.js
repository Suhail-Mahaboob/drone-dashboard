function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if(message !== "") {
        let chatBox = document.getElementById("chatBox");

        // User message
        let userMsg = document.createElement("div");
        userMsg.className = "message user";
        userMsg.textContent = message;
        chatBox.appendChild(userMsg);

        // Bot reply (dummy for now)
        let botMsg = document.createElement("div");
        botMsg.className = "message bot";
        botMsg.textContent = "You asked about: " + message;
        chatBox.appendChild(botMsg);

        input.value = "";
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}
