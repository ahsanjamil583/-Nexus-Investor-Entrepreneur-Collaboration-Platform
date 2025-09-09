const mongoose = require("mongoose");
const Joi = require("joi");

const chatSchema = new mongoose.Schema({
    members: {
        type: Array,
    }
});


const Chat = mongoose.model('Chat', chatSchema);

function validateChat(chat) {
    const Schema = Joi.object({
        members: Joi.array(),
    });
    return Schema.validate(chat);
}

module.exports.Chat = Chat;
module.exports.chatSchema = chatSchema;
module.exports.validateChat = validateChat;