const express = require("express");
const { Chat } = require("../models/chat");
const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const chat = new Chat({
            members: [req.body.senderId, req.body.recieverId],
        });
        await chat.save();
        res.status(200).send(chat);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/:userId", async (req, res) => {
    try {
        const chats = await Chat.find({
            members: {$in: [req.params.userId]}
        });
        if(!chats) return res.status(404).send("The chats was not found with the given Id.");
        res.status(200).send(chats);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/:firstId/:secondId", async (req, res) => {
    try {
        const chat = await Chat.find({
            members: {$all: [req.params.firstId, req.params.secondId]}
        });
        if(!chat) return res.status(404).send("The was not found.");
        res.status(200).send(chat);
    } catch (error) {
        res.status(500).send(error);
    }
})


module.exports = router;