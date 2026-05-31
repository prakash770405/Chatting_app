const mongoose = require("mongoose");

const chatboxSchema = new mongoose.Schema({
    sender: {
        type: String,
    },
    receiver: {
        type: String
    },
    message:{
        type:String
    },
    createdAt:{
        type: Date,
        default: Date.now(),
    }
})

const Allchat=new mongoose.model('Allchat',chatboxSchema);
module.exports=Allchat;