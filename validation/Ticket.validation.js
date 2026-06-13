const Joi = require("joi");

const ticketSchema = Joi.object({
  event_id: Joi.number().required(),

  seat_id: Joi.number().required(),

  price: Joi.number()
    .integer()
    .required(),

  servise_fee: Joi.number()
    .integer()
    .required(),

  status_id: Joi.number()
    .integer()
    .required(),

  ticket_type: Joi.number()
    .integer()
    .required(),
});

const ValidateTicket = (data) => ticketSchema.validate(data);

module.exports = {
  ValidateTicket,
};