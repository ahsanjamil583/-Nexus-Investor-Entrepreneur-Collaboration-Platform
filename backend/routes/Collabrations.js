const express = require("express");
const { Collabration } = require("../models/colabration");
const router = express.Router();


router.post("/", async (req, res) => {
    try {
        const collabration = new Collabration({
            investor: req.body.investorId,
            entrepreneurer: req.body.entrepreneurerId,
            status: req.body.status,
        });
        await collabration.save();
        res.status(200).send(collabration);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.put("/:id", async (req, res) => {
    try {
        const collabration = await Collabration.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status
            },
            {new: true}
        )
        res.status(200).send(collabration);
    } catch (error) {
        res.status(500).send(error);
    }
})


router.get("/", async (req, res) => {
    try {
        const collabrations = await Collabration.find().populate("investor entrepreneurer", "name email role");
        res.status(200).send(collabrations);
    } catch (error) {
        console.error("Error fetching collabrations:", error);
         res.status(500).send({ message: "Server Error", error });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const collabration = await Collabration.findByIdAndDelete(req.params.id);
        if(!collabration) return res.status(404).send("The collabration was not found with the given id.");
        res.status(200).send(collabration);
    } catch (error) {
        res.status(500).send(error);
    }
});




module.exports = router;