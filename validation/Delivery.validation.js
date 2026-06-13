const Joi = require("joi");

const deliverySchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
});

const ValidateDelivery = (data) => deliverySchema.validate(data);

module.exports = {
  ValidateDelivery,
};