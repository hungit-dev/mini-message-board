const { Router } = require("express");
const indexRouter = Router();
const controller = require('../controllers/messagesController.js');
const { validateMessage } = require('../controllers/messagesController.js');
indexRouter.get("/",controller.displayMessagesGet)

indexRouter.get("/new", (req, res) => {
  res.render("form", { title: "New Message" , errors: []});
});
indexRouter.get("/success-page", (req, res) => {
  res.render("success-page");
});
indexRouter.get("/messages/:messageId", controller.showMessageDetailsGet);

indexRouter.post("/new",validateMessage, controller.addNewMessagePost);

module.exports = indexRouter;
