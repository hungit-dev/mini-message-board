const db = require("../db/queries");
const { body, validationResult } = require("express-validator");


const validateMessage=[
    body("author-name")
       .trim()
       .notEmpty()
       .withMessage("Name cannot be empty.")
       .isAlpha()
       .withMessage("Name must only contain alphabet letters"),
    body("message-text")
        .trim()
        .notEmpty()
        .withMessage("Message cannot be empty")
];
async function getMessagesGet (){
    return  await db.getAllMessages();
   
}
async function displayMessagesGet(req,res){
    messages = await getMessagesGet();
    res.render("index", { title: "Mini Messageboard", messages: messages });
}

async function showMessageDetailsGet(req,res){
    messages = await getMessagesGet();
    res.render("message", {
    author: messages[req.params.messageId].user,
    text: messages[req.params.messageId].text,
    date: messages[req.params.messageId].added,
  });
}

async function addNewMessagePost(req,res){
    const errors = validationResult(req); 
    if (!errors.isEmpty()){
        return res.status(400).render("form",{ title: "New Message",errors:errors.array()})
    }
    await db.addNewMessage(req.body["author-name"],req.body["message-text"])
    res.redirect("/success-page");
}



module.exports = {
    displayMessagesGet,
    showMessageDetailsGet,
    addNewMessagePost,
    validateMessage
}