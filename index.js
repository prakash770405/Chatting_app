const express = require("express");
const mongoose = require('mongoose');
const allchat = require("./Models/Chatbox");

const app = express();


app.set(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

main().then(res => { console.log(`connection to Chatbox in database is created..`) })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/Chatbox');
    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}



app.get("/", async (req, res) => {
    res.send(`app is working`);
//     const chats=new allchat({
//         sender:"roshan",
//         receiver:"priya",
//         message:"hello g!",
        
//     })
//     const result= await chats.save();
//    console.log(result);
})

app.listen(8080, (req, res) => {
    console.log(`app is listening on port 8080`);
})

