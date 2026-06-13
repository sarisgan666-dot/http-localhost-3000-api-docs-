const Joi = require("joi");

const venueTypeSchema = Joi.object({
  name: Joi.string().required(),
});

const ValidateVenueType = (data) => venueTypeSchema.validate(data);

module.exports = {
  ValidateVenueType,
};
