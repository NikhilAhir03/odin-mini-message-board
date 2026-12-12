// The messages are kept in an array for now, so they reset when the server restarts.
// The functions are async so they can later be swapped for database queries.
let nextId = 1;

const messages = [
  { id: nextId++, username: "Amando", text: "Hi there!", added: new Date() },
  { id: nextId++, username: "Charles", text: "Hello World!", added: new Date() },
];

async function getAllMessages() {
  // Newest first
  return [...messages].reverse();
}

async function getMessageById(id) {
  return messages.find((message) => message.id === id) ?? null;
}

async function addMessage(username, text) {
  messages.push({ id: nextId++, username, text, added: new Date() });
}

module.exports = {
  getAllMessages,
  getMessageById,
  addMessage,
};
