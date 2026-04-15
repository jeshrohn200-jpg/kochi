// Ensure audio is unlocked in browsers
let initialized = false;
function initAudio() {
    if (!initialized) {
        const audio = document.getElementById("botAudio");
        if (audio) {
            audio.load(); // preload and unlock the Audio element
        }
        initialized = true;
    }
}

// Add global listeners to unlock audio on first interaction
document.body.addEventListener('click', initAudio, { once: true });
document.body.addEventListener('keydown', initAudio, { once: true });
document.body.addEventListener('touchstart', initAudio, { once: true });

function sendMessage() {
    initAudio(); // Also call on send just in case
    
    const inputField = document.getElementById("userInput");
    const text = inputField.value.trim();
    if (text === "") return;

    addMessage(text, "user-msg");
    inputField.value = "";

    handleUserMessage(text.toLowerCase());
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function handleUserMessage(msg) {
    if (msg.includes("how are you")) {
        const audio = document.getElementById("botAudio");
        
        audio.currentTime = 0;
        let playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                addMessage("Playing audio response...", "bot-msg");
            }).catch(error => {
                console.error("Audio playback blocked:", error);
                showPlayFallback();
            });
        }
    } else {
        addMessage("I am a simple bot. Try asking 'how are you'.", "bot-msg");
    }
}

function showPlayFallback() {
    addMessage("Browser blocked auto-play. Click to play:", "bot-msg");
    
    const chatbox = document.getElementById("chatbox");
    const lastMsg = chatbox.lastElementChild;
    
    const btn = document.createElement("button");
    btn.innerHTML = "▶ Play Audio";
    btn.style.marginTop = "8px";
    btn.style.padding = "8px 15px";
    btn.style.fontSize = "13px";
    btn.style.borderRadius = "20px";
    btn.style.backgroundColor = "#28a745";
    btn.style.display = "inline-block";
    btn.style.width = "auto";
    
    btn.onclick = function() {
        const audio = document.getElementById("botAudio");
        audio.play();
        btn.innerText = "Playing...";
        btn.style.backgroundColor = "#555";
        setTimeout(() => {
            btn.innerText = "▶ Play Again";
            btn.style.backgroundColor = "#28a745";
        }, 2000);
    };
    
    lastMsg.appendChild(document.createElement("br"));
    lastMsg.appendChild(btn);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function addMessage(text, className) {
    const chatbox = document.getElementById("chatbox");
    const msgDiv = document.createElement("div");
    msgDiv.className = "message " + className;
    msgDiv.innerText = text;
    chatbox.appendChild(msgDiv);
    chatbox.scrollTop = chatbox.scrollHeight; // Scroll to bottom
}
