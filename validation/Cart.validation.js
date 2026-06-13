const Joi = require("joi");

const cartSchema = Joi.object({
  cart_id: Joi.string().min(3).max(50).required().messages({
    "string.empty": "Savat ID bo'sh bo'lishi mumkin emas",
    "any.required": "Savat ID majburiy maydon"
  }),
  payment_id: Joi.string().required().messages({
    "any.required": "To'lov ID majburiy"
  }),
  delivery_id: Joi.string().required().messages({
    "any.required": "Yetkazib berish ID majburiy"
  }),
  discount_id: Joi.number().integer().optional().allow(null),
  status_id: Joi.number().integer().optional().allow(null),
});

const ValidateCart = (data) => cartSchema.validate(data, { abortEarly: false });

module.exports = {
  ValidateCart,
};