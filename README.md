# Mini Message Board

A small message board built with Express and EJS for [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-mini-message-board) NodeJS course.

## Features

- The home page lists every message with its author and date, newest first
- The form at `/new` posts a new message. It's checked on the server with [express-validator](https://express-validator.github.io/): the name and the message are required and have a maximum length. If something is wrong, the form is shown again with the errors and with what you typed
- Every message has an "Open" link to its own page at `/messages/:id`
- A 404 page for unknown addresses and an error page for server errors

## How the code is organised

| File or folder | What it does |
| --- | --- |
| `app.js` | Sets up Express, EJS, static files and form parsing |
| `routes/indexRouter.js` | The routes |
| `controllers/messagesController.js` | Handles each route and validates the form |
| `db/queries.js` | Functions to read and add messages (kept in an array for now) |
| `views/` | EJS templates, with a shared header and footer in `views/partials/` |
| `public/styles.css` | The styles |

## Running it

You need [Node.js](https://nodejs.org/) installed.

```bash
npm install
npm start
```

Then open http://localhost:3000.
