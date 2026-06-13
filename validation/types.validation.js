const Joi = require("joi");

const typesSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
});

const ValidateTypes = (data) => typesSchema.validate(data);

module.exports = {
  ValidateTypes,
};