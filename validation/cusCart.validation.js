const Joi = require("joi");

const cusCartSchema = Joi.object({
  customer_id: Joi.number().required(),
  name: Joi.string().min(3).max(50).required(),
  phone: Joi.string().required(),

  number: Joi.string().pattern(/^\d{12,19}$/).required(),

  year: Joi.number().integer().required(),
  month: Joi.number().integer().min(1).max(12).required(),

  is_active: Joi.boolean().required(),
  is_main: Joi.boolean().required(),
});
const ValidateCusCart = (data) => cusCartSchema.validate(data);

module.exports = {
  ValidateCusCart,
};
