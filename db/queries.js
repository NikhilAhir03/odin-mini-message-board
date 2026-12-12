const pool = require("./pool");

// Biggest value a PostgreSQL INTEGER column can hold
const MAX_ID = 2147483647;

async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages ORDER BY added DESC, id DESC");
  return rows;
}

async function getMessageById(id) {
  if (!Number.isInteger(id) || id < 1 || id > MAX_ID) {
    return null;
  }

  const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1", [id]);
  return rows[0] ?? null;
}

async function addMessage(username, text) {
  await pool.query("INSERT INTO messages (username, text) VALUES ($1, $2)", [username, text]);
}

module.exports = {
  getAllMessages,
  getMessageById,
  addMessage,
};
