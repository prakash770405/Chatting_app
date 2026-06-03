const express = require("express");
const mongoose = require('mongoose'); 
const engine = require('ejs-mate');

const Owner = require("./Models/Chatowner");
const Allchat = require("./Models/message");
const MONGO_URL='mongodb://127.0.0.1:27017/Chatbox';
const port=8080;
const app = express();

app.engine('ejs', engine);
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

main().then(res => { console.log(`connection to Chatbox in database is created..`) })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect(MONGO_URL);
    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}



app.get("/", async (req, res) => {
    const chat= await Allchat.find({});
    console.log(chat);   
    res.render("Message.ejs",{chat});

})

app.get("/login",(req,res)=>{
    res.render("loginpage.ejs");
})

app.listen(port, (req, res) => {
    console.log(`app is listening on port 8080`);
})

