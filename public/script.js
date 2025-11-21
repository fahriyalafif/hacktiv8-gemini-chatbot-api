const chatInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const chatBox = document.getElementById('chat-box');

let userText = null;
const API_URL = '/api/chat';

const handleOutgoingChat = () => {
  userText = chatInput.value.trim();
  if (!userText) return;

  chatInput.value = '';
  const html = `<div class="message user-message"><p>${userText}</p></div>`;
  chatBox.insertAdjacentHTML('beforeend', html);

  setTimeout(() => {
    const thinkingMessage = `<div class="message bot-message"><p>Thinking...</p></div>`;
    chatBox.insertAdjacentHTML('beforeend', thinkingMessage);
    chatBox.scrollTo(0, chatBox.scrollHeight);
    getChatResponse(userText);
  }, 600);
};

const getChatResponse = async (incomingChatText) => {
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      conversation: [{ role: 'user', text: incomingChatText }],
    }),
  };

  try {
    const response = await fetch(API_URL, requestOptions);
    const data = await response.json();
    const thinkingElement = chatBox.querySelector('.bot-message:last-child p');
    if (thinkingElement) {
        if (data.result) {
            thinkingElement.textContent = data.result;
        } else {
            thinkingElement.textContent = "Sorry, I didn't get a response.";
        }
    }
  } catch (error) {
    const thinkingElement = chatBox.querySelector('.bot-message:last-child p');
    if (thinkingElement) {
        thinkingElement.textContent = 'Oops! Something went wrong. Please try again.';
    }
  } finally {
    chatBox.scrollTo(0, chatBox.scrollHeight);
  }
};

chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleOutgoingChat();
  }
});

sendBtn.addEventListener('click', handleOutgoingChat);
