const Joi = require("joi");

const seatTypeSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
});

const ValidateSeatType = (data) => seatTypeSchema.validate(data);

module.exports = {
  ValidateSeatType,
};