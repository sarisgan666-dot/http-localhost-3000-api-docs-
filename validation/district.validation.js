const Joi = require("joi");

const districtSchema = Joi.object({
  name: Joi.string().required(),
  regionId: Joi.number().integer().required(),
});

const ValidateDistrict = (data) => districtSchema.validate(data);

module.exports = {
  ValidateDistrict,
};
