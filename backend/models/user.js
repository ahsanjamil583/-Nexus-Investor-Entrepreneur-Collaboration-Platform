const mongoose = require("mongoose");
const Joi = require("joi");


const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
        type: String,
        enum: ["entrepreneur", "investor"],
        default: "entrepreneur"
    },
    location: {
        type: String,
        default: "San Francisco, CA"
    }
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

function validateUser(user) {
    const Schema = Joi.object({
        name: Joi.string(),
        email: Joi.string(),
        password: Joi.string(),
        role: Joi.string(),
    });

    return Schema.validate(user);
}

module.exports.User = User;
module.exports.validateUser = validateUser;
module.exports.userSchema = userSchema;