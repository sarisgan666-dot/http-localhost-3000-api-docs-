const Joi = require("joi");

const venueSchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),

  address: Joi.string().required(),

  location: Joi.string().allow(null, ""),

  site: Joi.string().allow(null, ""),

  phone: Joi.string().allow(null, ""),

  schema: Joi.string().allow(null, ""),

  regionId: Joi.number().integer().required(),

  districtId: Joi.number().integer().required(),
});

const ValidateVenue = (data) => venueSchema.validate(data);

module.exports = {
  ValidateVenue,
};