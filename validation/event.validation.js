const Joi = require("joi");

const eventSchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  photo: Joi.string().max(500).allow(null, ""),
  start_date: Joi.date().required(),
  start_time: Joi.string()
    .pattern(/^\d{2}:\d{2}:\d{2}$/)
    .required(),
  finish_date: Joi.date().required(),
  finish_time: Joi.string()
    .pattern(/^\d{2}:\d{2}:\d{2}$/)
    .required(),
  info: Joi.string().max(1000).allow(null, ""),
  event_type_id: Joi.number().integer().required(),
  human_category_id: Joi.number().integer().required(),
  venue_id: Joi.number().integer().required(),
  lang_id: Joi.number().integer().required(),
  release_date: Joi.date().required(),
});

const ValidateEvent = (data) => eventSchema.validate(data);

module.exports = {
  ValidateEvent,
};
