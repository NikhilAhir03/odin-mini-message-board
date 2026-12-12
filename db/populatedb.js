#! /usr/bin/env node

// Creates the messages table and adds two sample messages.
// Run it with: npm run db:setup
// or with a connection string: node db/populatedb.js postgresql://user:password@host:5432/dbname
const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR(50) NOT NULL,
  text VARCHAR(500) NOT NULL,
  added TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- The sample messages are only added when the table is empty
INSERT INTO messages (username, text)
SELECT * FROM (VALUES ('Amando', 'Hi there!'), ('Charles', 'Hello World!')) AS sample (username, text)
WHERE NOT EXISTS (SELECT 1 FROM messages);
`;

async function main() {
  const connectionString = process.argv[2] || process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("Set DATABASE_URL or pass a connection string as an argument.");
  }

  console.log("Setting up the database...");
  const client = new Client({ connectionString });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Done!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
