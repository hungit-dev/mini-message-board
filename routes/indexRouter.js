const { Router } = require("express");
const indexRouter = Router();
//default messages
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];
indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});
indexRouter.get("/new", (req, res) => {
  res.render("form", { title: "New Message" });
});
indexRouter.get("/success-page", (req, res) => {
  res.render("success-page");
});
indexRouter.get("/messages/:messageId", (req, res) => {
  res.render("message", {
    author: messages[req.params.messageId].user,
    text: messages[req.params.messageId].text,
    date: messages[req.params.messageId].added,
  });
});

indexRouter.post("/new", (req, res) => {
  messages.push({
    text: req.body["message-text"],
    user: req.body["author-name"],
    added: new Date(),
  });
  res.redirect("/success-page");
});

module.exports = indexRouter;
