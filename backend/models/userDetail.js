const mongoose = require("mongoose");
const Joi = require("joi");


const userDetailSchema = new mongoose.Schema({
    user: {
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    company: {
        type: String,
    },
    about: {
        type: String,
    },
    overview: {
        type: String
    },
    image: {
        type: String,
    },
    location: {
        type: String,
    },
    fund: {
        type: String,
    },
    investemnts : {
        type: String,
    },
    stage :{
        type: Array
    },
    interests: {
        type: Array,
    }
});

const UserDetail = mongoose.model('UserDetail', userDetailSchema);

function validateUserDetail(userDetail) {
    const Schema = Joi.object({
        user: Joi.string(),
        company: Joi.string(),
        about: Joi.string(),
        overview: Joi.string(),
        image: Joi.string(),
        location: Joi.string(),
        fund: Joi.string(),
        investemnts: Joi.string(),
        stage: Joi.array(),
        interests: Joi.array(),
    });
    return Schema.validate(userDetail);
}

module.exports.UserDetail = UserDetail;
module.exports.validateUserDetail = validateUserDetail;