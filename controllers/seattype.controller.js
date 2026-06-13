const { Op } = require("sequelize");
const { SeatType } = require("../models");
const { ValidateSeatType } = require("../validation/seattype.validation");

// CREATE
exports.createSeattype = async (req, res) => {
  try {
  const { error } = ValidateSeatType(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const { name } = req.body;

    const newSeattype = await SeatType.create({
      name,
    });

    res.status(201).send(newSeattype);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// GET ALL
exports.getAllSeatTypes = async (req, res) => {
  try {
    const seatTypes = await SeatType.findAll();

    res.status(200).send(seatTypes);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// GET BY ID
exports.getSeattypeById = async (req, res) => {
  try {
    const { id } = req.params;

    const seatType = await SeatType.findByPk(id);

    if (!seatType) {
      return res.status(404).send({
        message: "Seat type not found",
      });
    }

    res.status(200).send(seatType);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// UPDATE
exports.updateSeattype = async (req, res) => {
  try {
    const { error } = ValidateSeatType(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const { id } = req.params;

    const seatType = await SeatType.findByPk(id);

    if (!seatType) {
      return res.status(404).send({
        message: "Seat type not found",
      });
    }

    await seatType.update(req.body);

    res.status(200).send(seatType);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// DELETE
exports.deleteSeattype = async (req, res) => {
  try {
    const { id } = req.params;

    const seatType = await SeatType.findByPk(id);

    if (!seatType) {
      return res.status(404).send({
        message: "Seat type not found",
      });
    }

    await seatType.destroy();

    res.status(200).send({
      message: "Seat type deleted successfully",
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
