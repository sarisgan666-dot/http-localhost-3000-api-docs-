const Joi = require("joi");

const humanSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  start_age: Joi.number().integer().required(),
  finish_age: Joi.number().integer().required(),
  gender: Joi.string().valid("male", "female").required(),
});

const ValidateHuman = (data) => humanSchema.validate(data);

module.exports = {
  ValidateHuman,
};
