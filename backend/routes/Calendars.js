const express = require("express");
const { validateCalendar, Calendar } = require("../models/calendar");
const router = express.Router();
 

router.post("/", async (req, res) => {
    const result = validateCalendar(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const calendar = new Calendar({
            title: req.body.title,
            start: req.body.start,
            end: req.body.end
        });
        await calendar.save();
        res.status(200).send(calendar);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/", async (req, res) => {
    try {
        const calendars = await Calendar.find();
        res.status(200).send(calendars);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/:id", async (req, res) => {
    try {
        const calendar = await Calendar.findById(req.params.id);
        if(!calendar) return res.status(404).send("The calendar was not found with the given id.");
        res.status(200).send(calendar);
    } catch (error) {
        res.status(500).send(error);
    }
});



module.exports = router;