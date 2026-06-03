const mongoose = require("mongoose");

const chatboxSchema = new mongoose.Schema({
    owner: {
        type: String,
    },
    receiver: {
        type: String
    },
    password:{
        type:String
    },
    createdAt:{
        type: Date,
        default: Date.now(),
    }
})

module.exports= mongoose.model('Chatowner',chatboxSchema);
