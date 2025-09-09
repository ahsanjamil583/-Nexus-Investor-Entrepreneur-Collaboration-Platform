const mongoose = require("mongoose");
const Joi = require("joi");


const dealSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    userDetail : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserDetail"
    },
    equity: {
        type: String,
    },
    status: {
        type: String,
    },
    date: {
        type: Date,
        default: Date.now(),
    },
})

const Deal = mongoose.model('Deal', dealSchema);

function validateDeal(deal) {
    const Schema = Joi.object({
        userId: Joi.string(),
        userDetailId: Joi.string(),
        equity: Joi.string(),
        status: Joi.string(),
    });
    return Schema.validate(deal);
}

module.exports.Deal = Deal;
module.exports.validateDeal = validateDeal;