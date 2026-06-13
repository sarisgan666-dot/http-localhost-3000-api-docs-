const Joi = require("joi");

const venuePhotoSchema = Joi.object({
    venueId: Joi.number().integer().required(),
    url: Joi.string().required(),
});

const ValidateVenuePhoto = (data) => venuePhotoSchema.validate(data);

module.exports = { ValidateVenuePhoto };