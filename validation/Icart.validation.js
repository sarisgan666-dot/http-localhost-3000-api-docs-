const Joi = require("joi");

/**
 * Icart ma'lumotlarini tekshirish uchun schema
 */
const icartSchema = Joi.object({
  ticket_id: Joi.string().required().messages({
    "string.empty": "Ticket ID bo'sh bo'lishi mumkin emas",
    "any.required": "Ticket ID majburiy maydon"
  }),
  cart_id: Joi.string().required().messages({
    "string.empty": "Cart ID bo'sh bo'lishi mumkin emas",
    "any.required": "Cart ID majburiy maydon"
  })
});

/**
 * Ma'lumotlarni validatsiya qilish funksiyasi
 * @param {Object} data - req.body orqali kelayotgan ma'lumot
 */
const ValidateIcart = (data) => icartSchema.validate(data, { abortEarly: false });

module.exports = {
  ValidateIcart,
};