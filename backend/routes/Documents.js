const express = require("express");
const multer = require("multer");
const imagekit = require("../imagekit/ImageKit");
const { Document } = require("../models/document"); 

const router = express.Router();
const upload = multer();


router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    console.log("File:", req.file);
    console.log("UserId:", req.body.userId);

    const result = await imagekit.upload({
      file: req.file.buffer.toString("base64"),
      fileName: req.file.originalname
    });

    const document = new Document({
      fileName: result.name,
      type: req.file.mimetype,
      size: req.file.size,
      url: result.url,
      user: req.body.userId
    });

    await document.save();
    res.status(200).send(document);

  } catch (error) {
    console.error("Upload error:", error.message);
    res.status(500).send({ error: error.message });
  }
});



router.get("/", async (req, res) => {
    try {
        const documents = await Document.find();
        res.status(200).send(documents);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const document = await Document.findByIdAndDelete(req.params.id);
        if(!document) return res.status(404).send("The Document was not found with the given Id.");
        res.status(200).send(document);
    } catch (error) {
        res.status(500).send(error);
    }
});


module.exports = router;


