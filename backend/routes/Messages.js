const express = require("express");
const { Message } = require("../models/message");
const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const message = new Message({
            chatId: req.body.chatId,
            senderId: req.body.senderId,
            text: req.body.text,
        });
        await message.save();
        
        res.status(200).send(message);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/:chatId", async (req, res) => {
    try {
        const message = await Message.find({chatId: req.params.chatId});
        res.status(200).send(message);
    } catch (error) {
        res.status(500).send(error);
    }
})

module.exports = router;