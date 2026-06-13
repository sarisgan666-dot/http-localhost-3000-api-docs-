const Joi = require("joi");

const ticketStatusSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(30)
    .required(),
});

const ValidateTicketStatus = (data) => ticketStatusSchema.validate(data);

module.exports = {
  ValidateTicketStatus,
};