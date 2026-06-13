const Joi = require("joi");

const regionSchema = Joi.object({
  name: Joi.string().required(),
});

const ValidateRegion = (data) => regionSchema.validate(data);

module.exports = {
  ValidateRegion,
};
