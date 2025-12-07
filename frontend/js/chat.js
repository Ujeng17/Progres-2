/* chat.js - connects to socket.io on same host */
export function initChat(messagesElId, formId, room) {
  const socket = io();
  const messages = document.getElementById(messagesElId);
  const form = document.getElementById(formId);
  socket.emit('join', room);
  socket.on('message', msg => {
    const div = document.createElement('div');
    div.className = 'glass p-3 rounded';
    div.textContent = msg.text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[name=message]');
    const text = input.value.trim();
    if (!text) return;
    socket.emit('message', { report_id: room.replace('report_',''), sender_id: null, text });
    input.value = '';
  });
}
