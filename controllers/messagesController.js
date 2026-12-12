const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");

const validateMessage = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Please enter your name.")
    .isLength({ max: 50 })
    .withMessage("Your name can be at most 50 characters long."),
  body("text")
    .trim()
    .notEmpty()
    .withMessage("Please write a message.")
    .isLength({ max: 500 })
    .withMessage("A message can be at most 500 characters long."),
];

async function listMessages(req, res) {
  const messages = await db.getAllMessages();
  res.render("index", { title: "Messages", messages });
}

function newMessageForm(req, res) {
  res.render("form", { title: "New message", errors: [], values: {} });
}

const createMessage = [
  validateMessage,
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render("form", {
        title: "New message",
        errors: errors.array(),
        values: req.body,
      });
    }

    const { username, text } = matchedData(req);
    await db.addMessage(username, text);
    res.redirect("/");
  },
];

async function showMessage(req, res) {
  const id = Number(req.params.id);
  const message = Number.isInteger(id) ? await db.getMessageById(id) : null;

  if (!message) {
    return res.status(404).render("404", { title: "Message not found" });
  }
  res.render("message", { title: `Message from ${message.username}`, message });
}

module.exports = {
  listMessages,
  newMessageForm,
  createMessage,
  showMessage,
};
