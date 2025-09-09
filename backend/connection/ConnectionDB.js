const mongoose = require("mongoose");


mongoose.connect("mongodb://localhost/internship-second-task")
    .then(() => console.log(`Connected to MongoDB...`))
    .catch(err => console.log(`Could not connected to mongodb...`))