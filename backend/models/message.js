const mongoose = require("mongoose");
const Joi = require("joi");
const { text } = require("express");

const messageSchema = new mongoose.Schema({
    chatId: {
        type: String
    },
    senderId: {
        type: String,
    },
    text: {
        type: String
    }
});


const Message = mongoose.model('Message', messageSchema);

function validateMessage(message) {
    const Schema = Joi.object({
        chatId: Joi.string(),
        senderId: Joi.string(),
        text: Joi.string(),
    });
    return Schema.validate(message);
}


module.exports.validateMessage = validateMessage;
module.exports.Message = Message;