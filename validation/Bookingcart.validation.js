const Joi = require("joi");

const bookingcartSchema = Joi.object({
  customer_id: Joi.number().integer().required(),
  status_id: Joi.alternatives()
    .try(
      Joi.number().integer().positive(),
      Joi.string().valid("pending", "confirmed", "cancelled"),
    )
    .required(),
  cart_id: Joi.number().integer().positive().optional(),
  payment_method_id: Joi.number().integer().positive().optional(),
  delivery_method_id: Joi.number().integer().positive().optional(),
  finished: Joi.boolean().optional(),
  finishedAt: Joi.date().optional(),
  createdAt: Joi.date().optional(),
  discount_coupon_id: Joi.number().integer().optional(),
});

const ValidateBookingcart = (data) => bookingcartSchema.validate(data);

module.exports = {
  ValidateBookingcart,
};