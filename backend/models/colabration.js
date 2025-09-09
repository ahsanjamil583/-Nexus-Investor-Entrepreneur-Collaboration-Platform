const mongoose = require("mongoose");
const Joi = require("joi");


const collabrationSchema = new mongoose.Schema({
    investor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    entrepreneurer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    status: {
        type: String,
        enum: ["accepted", "pending", "rejected"],
        default: "pending"
    },
}, {timestamps: true});

const Collabration = mongoose.model('Collabration', collabrationSchema);

function validateCollabration(collabration) {
    const Schema = Joi.object({
        invstorId: Joi.string(),
        entrepreneurerId: Joi.string()
    });
    return Schema.validate(collabration);
}


module.exports.Collabration = Collabration;
module.exports.validateCollabration = validateCollabration;