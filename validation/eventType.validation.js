const Joi = require("joi");

const eventTypeSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  parent_event_type_id: Joi.number().integer().allow(null, ""),
});

const ValidateEventType = (data) => eventTypeSchema.validate(data);

module.exports = {
  ValidateEventType,
};
