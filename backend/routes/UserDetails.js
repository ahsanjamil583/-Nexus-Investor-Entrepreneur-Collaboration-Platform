const express = require("express");
const { validateUserDetail, UserDetail } = require("../models/userDetail");
const router = express.Router();


router.post("/", async (req, res) => {
    const result = validateUserDetail(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const userDetail = new UserDetail({
            user: req.body.user,
            company: req.body.company,
            about: req.body.about,
            overview: req.body.overview,
            image: req.body.image,
            location: req.body.location,
            fund: req.body.fund,
            investemnts: req.body.investemnts,
            stage: req.body.stage,
            interests: req.body.interests
        });
        await userDetail.save();
        res.status(200).send(userDetail);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/", async (req, res) => {
    try {
        const userDetails = await UserDetail.find().populate("user", "name email role");
        res.status(200).send(userDetails);
    } catch (error) {
        res.status(500).send(error);
    }
});


router.get("/category", async (req, res) => {
  try {
    let filter = {};

    if(req.query.company) {
        filter.company = req.query.company
    }
    if(req.query.location) {
        filter.location = req.query.location
    }
    if(req.query.fund) {
        filter.fund = req.query.fund
    }
    if(req.query.interests) {
        filter.interests = req.query.interests
    }
    if(req.query.stage) {
        filter.stage = req.query.stage
    }
    const userDetails = await UserDetail.find(filter).populate("user", "name email role");
    res.status(200).send(userDetails);
  } catch (error) {
    console.error("ERROR ===>", error.message, error.stack);
    res.status(500).send({ message: "Internal Server Error", error: error.message });
  }
});


router.get("/:id", async (req, res) => {
    try {
        const userDetail = await UserDetail.findById(req.params.id).populate("user", "name email role");
        if(!userDetail) return res.status(404).send("The UserDetail was not Found with the given Id.")
        res.status(200).send(userDetail);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.put("/:id", async (req, res) => {
    const result = validateUserDetail(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const userDetail = await UserDetail.findByIdAndUpdate(
            req.params.id,
            {
                user: req.body.userId,
                company: req.body.company,
                about: req.body.about,
                overview: req.body.overview,
                image: req.body.image,
                location: req.body.location,
                fund: req.body.fund,
                investemnts: req.body.investemnts,
                stage: req.body.stage,
                interests: req.body.interests
            },
            {new: true}
        )
        if(!userDetail) return res.status(404).send("The UserDetail was not Found with the given Id.")
        res.status(200).send(userDetail);
    } catch (error) {
        res.status(500).send(error);
    }
});




router.delete("/:id", async (req, res) => {
    try {
        const userDetail = await UserDetail.findByIdAndDelete(req.params.id);
        if(!userDetail) return res.status(404).send("The UserDetail was not Found with the given Id.")
        res.status(200).send(userDetail);
    } catch (error) {
        res.status(500).send(error);
    }
});




module.exports = router;