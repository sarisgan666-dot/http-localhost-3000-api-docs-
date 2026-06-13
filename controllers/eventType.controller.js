const { Op } = require("sequelize");
const { EventType } = require("../models");
const { ValidateEventType } = require("../validation/eventType.validation");

// CREATE
exports.createEventType = async (req, res) => {
  try {
  const { error } = ValidateEventType(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const { name } = req.body;

    const newEventType = await EventType.create({
      name,
    });

    res.status(201).send(newEventType);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// GET ALL
exports.getAllEventTypes = async (req, res) => {
  try {
    const eventTypes = await EventType.findAll();

    res.status(200).send(eventTypes);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// GET BY ID
exports.getEventTypeById = async (req, res) => {
  try {
    const { id } = req.params;

    const eventType = await EventType.findByPk(id);

    if (!eventType) {
      return res.status(404).send({
        message: "Event type not found",
      });
    }

    res.status(200).send(eventType);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// UPDATE
exports.updateEventType = async (req, res) => {
  try {
    const { error } = ValidateEventType(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const { id } = req.params;

    const eventType = await EventType.findByPk(id);

    if (!eventType) {
      return res.status(404).send({
        message: "Event type not found",
      });
    }

    await eventType.update(req.body);

    res.status(200).send(eventType);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// DELETE
exports.deleteEventType = async (req, res) => {
  try {
    const { id } = req.params;

    const eventType = await EventType.findByPk(id);

    if (!eventType) {
      return res.status(404).send({
        message: "Event type not found",
      });
    }

    await eventType.destroy();

    res.status(200).send({
      message: "Event type deleted successfully",
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
