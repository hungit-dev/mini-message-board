const db = require("../db/queries");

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
    await db.addNewMessage(req.body["author-name"],req.body["message-text"])
    res.redirect("/success-page");
}



module.exports = {
    displayMessagesGet,
    showMessageDetailsGet,
    addNewMessagePost
}