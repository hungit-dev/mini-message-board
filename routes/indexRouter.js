const { Router } = require("express");
const indexRouter = Router();
const controller = require('../controllers/usersController');

indexRouter.get("/",controller.displayMessagesGet)

indexRouter.get("/new", (req, res) => {
  res.render("form", { title: "New Message" });
});
indexRouter.get("/success-page", (req, res) => {
  res.render("success-page");
});
indexRouter.get("/messages/:messageId", controller.showMessageDetailsGet);

indexRouter.post("/new", controller.addNewMessagePost);

module.exports = indexRouter;
