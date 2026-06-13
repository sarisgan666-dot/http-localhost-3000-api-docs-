const Joi = require("joi");

const customerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  address: Joi.string().max(200).allow(null, ""),
});

const ValidateCustomer = (data) => customerSchema.validate(data);

module.exports = {
  ValidateCustomer,
};
