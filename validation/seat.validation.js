const Joi = require("joi");

const seatSchema = Joi.object({
  sector: Joi.number().integer().required(),
  row_number: Joi.number().integer().required(),
  number: Joi.number().integer().required(),
  venue_id: Joi.number().integer().required(),
  seat_type_id: Joi.number().integer().required(),
  location_in_schema: Joi.object().optional(),
});

const ValidateSeat = (data) => seatSchema.validate(data);

module.exports = {
  ValidateSeat,
};
