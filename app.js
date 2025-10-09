//setup
const express = require('express');  
const app = express(); 
const path = require("node:path");
require("dotenv").config();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));
const indexRouter=require("./routes/indexRouter")

app.use(express.urlencoded({ extended: true }));
app.use("/",indexRouter)


app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});