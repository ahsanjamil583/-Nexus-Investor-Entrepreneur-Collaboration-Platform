const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { validateUser, User } = require("../models/user");
const router = express.Router();


router.post("/signup", async (req, res) => {
    const { name, email, password } = req.body;
    const result = validateUser(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const emailExists = await User.findOne({
            email: email
        });
        if(emailExists) return res.status(404).send("Email already exists.");

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name: name,
            email: email,
            password: hashedPassword,
            role: req.body.role,
        });
        await user.save();

        const token = jwt.sign(
            {_id: user._id, name: user.name, email: user.email, role: user.role, location: user.location},
            process.env.SECRET_KEY
        );

        return res.status(200).send({token, user: {id: user._id, name: user.name, email: user.email, role: user.role, location: user.location}});
    } catch (error) {
        res.status(500).send(error);
    }
});


router.post("/entre-login", async (req, res) => {
    const { name, email, password} = req.body;
    const result = validateUser(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const user = await User.findOne({
            email: email,
            role: {$in: ["entrepreneur", "investor"]}
        });
        if(!user) return res.status(404).send("Invalid User");

        const validPass = await bcrypt.compare(password, user.password);
        if(!validPass) return res.status(404).send("Invalid User.");

        const token = jwt.sign(
            {_id: user._id, name: user.name, email: user.email, role: user.role, location: user.location},
            process.env.SECRET_KEY
        );

        return res.status(200).send({token, user: {id: user._id, name: user.name, email: user.email, role: user.role, location: user.location}});
    } catch (error) {
        res.status(500).send(error);
    }
});

router.post("/investor-login", async (req, res) => {
    const { name, email, password} = req.body;
    const result = validateUser(req.body);
    if(result.error) return res.status(400).send(result.error.details[0].message);

    try {
        const user = await User.findOne({
            email: email
        });
        if(!user) return res.status(404).send("Invalid User");

        if(user.role != "investor") return res.status(404).send("You are not an investor. Access Denied.");

        const validPass = await bcrypt.compare(password, user.password);
        if(!validPass) return res.status(404).send("Invalid User.");

        const token = jwt.sign(
            {_id: user._id, name: user.name, email: user.email, role: user.role, location: user.location},
            process.env.SECRET_KEY
        );

        return res.status(200).send({token, user: {id: user._id, name: user.name, email: user.email, role: user.role, location: user.location}});
    } catch (error) {
        res.status(500).send(error);
    }
});


router.put("/:id", async (req, res) => {
  try {
    let updateData = {};
    if (req.body.name) updateData.name = req.body.name;
    if (req.body.email) updateData.email = req.body.email;
    if (req.body.role) updateData.role = req.body.role;
    if (req.body.location) updateData.location = req.body.location;
    if (req.body.about) updateData.about = req.body.about;

    if (req.body.password) {
      const hashedPassword = await bcrypt.hash(req.body.password, 10);
      updateData.password = hashedPassword;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!user) return res.status(404).send("The user was not found with the given Id.");
    res.status(200).send(user);
  } catch (error) {
    res.status(500).send(error);
  }
});



module.exports = router;