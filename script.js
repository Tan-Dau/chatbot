const chatEl = document.getElementById('chat');
const formEl = document.getElementById('composer');
const inputEl = document.getElementById('messageInput');

function appendMessage(role, text) {
  const wrapper = document.createElement('div');
  wrapper.className = `message message--${role}`;

  const bubble = document.createElement('div');
  bubble.className = 'message__bubble';
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatEl.appendChild(wrapper);
  chatEl.scrollTop = chatEl.scrollHeight;
}

function simulateBotResponse(userText) {
  const fixedReply = "I'm a simple demo bot. You said: " + userText;
  setTimeout(() => {
    appendMessage('bot', fixedReply);
    inputEl.disabled = false;
    inputEl.focus();
  }, 500);
}

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;

  appendMessage('user', text);
  inputEl.value = '';
  inputEl.disabled = true;
  simulateBotResponse(text);
});

// Allow Enter to send and Shift+Enter for newline if we switch to textarea later
inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    formEl.requestSubmit();
  }
});

// Initial greeting
appendMessage('bot', 'Hello! I\'m your friendly demo bot. Ask me anything.');


