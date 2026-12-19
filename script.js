const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");
const welcome = document.getElementById("welcome");
const newChat = document.getElementById("newChat");

function addMessage(message, sender) {

    const messageElement = document.createElement("div");

    messageElement.classList.add("message");

    if (sender === "user") {
        messageElement.classList.add("user-message");
    } else {
        messageElement.classList.add("ai-message");
    }

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);
}

function getAIResponse(question) {

    const text = question.toLowerCase();

    if (text.includes("javascript")) {
        return "JavaScript is a programming language used to make websites interactive. It works with HTML and CSS.";
    }

    if (text.includes("html")) {
        return "HTML stands for HyperText Markup Language. It provides the structure of a web page.";
    }

    if (text.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It controls the design, colors, spacing and layout of websites.";
    }

    if (text.includes("function")) {
        return "A function is a reusable block of code that performs a particular task. Example: function greet() { console.log('Hello'); }";
    }

    if (text.includes("python")) {
        return "Python is a beginner-friendly programming language used in web development, automation, data science and AI.";
    }

    return "Good question! This is a demo response. Later, we will connect a real AI API to answer your questions.";
}

chatForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const question = messageInput.value.trim();

    if (question === "") return;

    welcome.style.display = "none";

    addMessage(question, "user");

    messageInput.value = "";

    setTimeout(function () {

        const answer = getAIResponse(question);

        addMessage(answer, "ai");

        chatMessages.scrollTop = chatMessages.scrollHeight;

    }, 500);

});

newChat.addEventListener("click", function () {

    chatMessages.innerHTML = "";

    welcome.style.display = "block";

    messageInput.value = "";

});

document.querySelectorAll(".suggestion").forEach(function (button) {

    button.addEventListener("click", function () {

        messageInput.value = button.textContent
            .replace(/^[^\w]+/, "").trim();

        messageInput.focus();

    });

});

messageInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        chatForm.requestSubmit();

    }

});