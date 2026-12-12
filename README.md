# Mini Message Board

A small message board built with Express, EJS and PostgreSQL for [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-mini-message-board) NodeJS course.

## Features

- The home page lists every message with its author and date, newest first
- The form at `/new` posts a new message. It's checked on the server with [express-validator](https://express-validator.github.io/): the name and the message are required and have a maximum length. If something is wrong, the form is shown again with the errors and with what you typed
- Every message has an "Open" link to its own page at `/messages/:id`
- Messages are saved in a PostgreSQL database with [pg](https://node-postgres.com/), so they're still there after the server restarts
- A 404 page for unknown addresses and an error page for server errors

## How the code is organised

| File or folder | What it does |
| --- | --- |
| `app.js` | Sets up Express, EJS, static files and form parsing |
| `routes/indexRouter.js` | The routes |
| `controllers/messagesController.js` | Handles each route and validates the form |
| `db/pool.js` | The database connection pool |
| `db/queries.js` | The SQL queries to read and add messages |
| `db/populatedb.js` | A script that creates the `messages` table and adds two sample messages |
| `views/` | EJS templates, with a shared header and footer in `views/partials/` |
| `public/styles.css` | The styles |

## Running it

You need [Node.js](https://nodejs.org/) 22.9 or newer and a PostgreSQL database.

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your database's connection string
3. Create the table and the sample messages:

   ```bash
   npm run db:setup
   ```

4. Start the server and open http://localhost:3000:

   ```bash
   npm start
   ```

On a hosting service, set `DATABASE_URL` (and `PORT` if needed) in its environment variable settings instead of using a `.env` file.
