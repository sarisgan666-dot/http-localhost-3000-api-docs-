const Joi = require("joi");

const paymentSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
});

const ValidatePayment = (data) => paymentSchema.validate(data);

module.exports = {
  ValidatePayment,
};