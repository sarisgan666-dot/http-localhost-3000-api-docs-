const Joi = require("joi");

const adminSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  login: Joi.string().min(3).max(50).required(),
  hashed_password: Joi.string().min(6).required(),
  is_active: Joi.boolean().default(true),
  is_creator: Joi.boolean().default(false),
  hashed_refresh_token: Joi.string().allow(null, ""),
});

const ValidateAdmin = (data) => adminSchema.validate(data);

module.exports = {
  ValidateAdmin,
};
