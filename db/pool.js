const { Pool } = require("pg");

// DATABASE_URL looks like postgresql://user:password@localhost:5432/mini_message_board
module.exports = new Pool({
  connectionString: process.env.DATABASE_URL,
});
