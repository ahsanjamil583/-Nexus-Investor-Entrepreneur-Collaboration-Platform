const express = require("express");
const { Deal, validateDeal } = require("../models/deal");
const router = express.Router();


router.post("/", async (req, res) => {

    const result = validateDeal(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const deal = new Deal({
            user: req.body.userId,
            userDetail: req.body.userDetailId,
            equity: req.body.equity,
            status: req.body.status,
        });
        await deal.save();
        res.status(200).send(deal);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/", async (req, res) => {
    try {
        const deals = await Deal.find().populate("userDetail user", "name role company fund stage image");
        res.status(200).send(deals);
    } catch (error) {
        res.status(500).send(error)
    }
});

router.get("/:id", async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id).populate("userDetail", "name company fund stage");
        if(!deal) return res.status(404).send("The deal was not found with the given id.");
        res.status(200).send(deal)
    } catch (error) {
        res.status(500).send(error)
    }
});


module.exports = router;