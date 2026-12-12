const { Router } = require("express");
const messagesController = require("../controllers/messagesController");

const indexRouter = Router();

indexRouter.get("/", messagesController.listMessages);
indexRouter.get("/new", messagesController.newMessageForm);
indexRouter.post("/new", messagesController.createMessage);
indexRouter.get("/messages/:id", messagesController.showMessage);

module.exports = indexRouter;
