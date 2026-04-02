const button = document.getElementById("start-btn");
const output = document.getElementById("output");
const circle = document.getElementById("circle");
const icon = document.getElementById("icon");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

/* ⏳ Delayed startup */
window.onload = () => {
    setTimeout(() => {
        circle.classList.remove("hidden");
        circle.classList.add("show", "idle");

        speak("Hello! I am your AI assistant. How can I help you?");
        output.innerText = "Click and speak...";
    }, 2000);
};

/* 🎤 Start */
recognition.onstart = () => {
    output.innerText = "Listening...";
    circle.classList.add("active");
    circle.classList.remove("idle");
};

/* Stop */
recognition.onend = () => {
    circle.classList.remove("active");
    circle.classList.add("idle");
};

/* Result */
recognition.onresult = (event) => {
    const command = event.results[0][0].transcript.toLowerCase();
    output.innerText = "You said: " + command;
    handleCommand(command);
};

button.onclick = () => recognition.start();

/* Speak */
function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

/* 🖼️ Icon display */
function showIcon(symbol) {
    icon.innerHTML = symbol;
    icon.classList.add("show");
    circle.classList.add("action");

    setTimeout(() => {
        icon.classList.remove("show");
        circle.classList.remove("action");
    }, 1500);
}

/* Commands */
function handleCommand(command) {

    if (command.includes("youtube")) {
        showIcon("▶️");
        speak("Opening YouTube");
        setTimeout(() => {
            window.location.href = "https://www.youtube.com";
        }, 1200);
    }

    else if (command.includes("google")) {
        showIcon("🔍");
        speak("Opening Google");
        setTimeout(() => {
            window.location.href = "https://www.google.com";
        }, 1200);
    }

    else if (command.includes("whatsapp")) {
        showIcon("💬");
        speak("Opening WhatsApp");
        setTimeout(() => {
            window.location.href = "https://web.whatsapp.com";
        }, 1200);
    }

    else if (command.includes("instagram")) {
        showIcon("📸");
        speak("Opening Instagram");
        setTimeout(() => {
            window.location.href = "https://www.instagram.com";
        }, 1200);
    }

    else if (command.includes("time")) {
        showIcon("⏰");
        const time = new Date().toLocaleTimeString();
        speak("Current time is " + time);
    }

    else if (command.includes("search")) {
        showIcon("🌐");
        let searchQuery = command.replace("search", "").trim();
        speak("Searching for " + searchQuery);
        setTimeout(() => {
            window.location.href = `https://www.google.com/search?q=${searchQuery}`;
        }, 1200);
    }

    else {
        showIcon("🤖");
        speak("Searching on Google");
        setTimeout(() => {
            window.location.href = `https://www.google.com/search?q=${command}`;
        }, 1200);
    }
}