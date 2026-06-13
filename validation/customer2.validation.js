const Joi = require("joi");

const customer2Schema = Joi.object({
  customer_id: Joi.number().integer().required(),
  name: Joi.string().min(2).max(100).required(),
  region_id: Joi.number().integer().required(),
  district_id: Joi.number().integer().required(),
  street: Joi.string().min(2).max(150).required(),
  house: Joi.string().min(1).max(50).required(),
  flat: Joi.number().integer().allow(null),
  location: Joi.string().max(200).allow(null, ""),
  post_index: Joi.string().max(20).allow(null, ""),
  info: Joi.string().max(500).allow(null, ""),
});

const ValidateCustomer2 = (data) => customer2Schema.validate(data);

module.exports = {
  ValidateCustomer2,
};
