const Joi = require("joi");

const langSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
});

const ValidateLang = (data) => langSchema.validate(data);

module.exports = {
  ValidateLang,
};
