const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const taskSelect = document.getElementById("task");
const typingIndicator = document.getElementById("typing-indicator");

// Function to add messages to chat
function addMessage(message, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.textContent = message;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight; // Auto scroll down
}

// Handle send button click
sendBtn.addEventListener("click", async () => {
  const message = userInput.value.trim();
  if (!message) return;

  // Show user message
  addMessage(message, "user");
  userInput.value = "";

  // Show typing indicator
  typingIndicator.classList.remove("hidden");

  try {
    // Send request to backend
    const response = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        task: taskSelect.value,
        userInput: message,
      }),
    });

    const data = await response.json();

    // Hide typing indicator
    typingIndicator.classList.add("hidden");

    if (data.result) {
      addMessage(data.result, "ai");
    } else {
      addMessage("⚠️ No response from AI.", "ai");
    }
  } catch (error) {
    typingIndicator.classList.add("hidden");
    addMessage("❌ Error connecting to server.", "ai");
  }
});

// Press Enter to send
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});
