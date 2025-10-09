const pool = require("./pool");
async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
}

async function addNewMessage(username,text){
    await pool.query('INSERT INTO messages ("user",text) VALUES ($1,$2)', [username,text]);
}


module.exports = {
    getAllMessages,
    addNewMessage
}