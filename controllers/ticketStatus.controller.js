const { Op } = require("sequelize");
const { ticketStatus } = require("../models");
const { ValidateTicketStatus } = require("../validation/ticketStatus");

// Create ticketStatus
exports.createTicketStatus = async (req, res) => {
  try {
  const { error } = ValidateTicketStatus(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const { name } = req.body;

    const existingStatus = await ticketStatus.findOne({
      where: { name },
    });

    if (existingStatus) {
      return res.status(409).json({
        message: "Bu status mavjud",
      });
    }

    const status = await ticketStatus.create({ name });

    res.status(201).json(status);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All ticketStatuses
exports.getTicketStatuses = async (req, res) => {
  try {
    const statuses = await ticketStatus.findAll();

    res.status(200).json(statuses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get ticketStatus By ID
exports.getTicketStatusById = async (req, res) => {
  try {
    const status = await ticketStatus.findByPk(req.params.id);

    if (!status) {
      return res.status(404).json({
        message: "Status topilmadi",
      });
    }

    res.status(200).json(status);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update ticketStatus
exports.updateTicketStatus = async (req, res) => {
  try {
    const { error } = ValidateTicketStatus(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const status = await ticketStatus.findByPk(req.params.id);

    if (!status) {
      return res.status(404).json({
        message: "Status topilmadi",
      });
    }

    await status.update(req.body);

    res.status(200).json(status);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete ticketStatus
exports.deleteTicketStatus = async (req, res) => {
  try {
    const status = await ticketStatus.findByPk(req.params.id);

    if (!status) {
      return res.status(404).json({
        message: "Status topilmadi",
      });
    }

    await status.destroy();

    res.status(200).json({
      message: "Status o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search ticketStatus
exports.searchTicketStatus = async (req, res) => {
  try {
    const { query } = req.query;

    const statuses = await ticketStatus.findAll({
      where: {
        name: {
          [Op.iLike]: `%${query}%`,
        },
      },
    });

    res.status(200).json(statuses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
