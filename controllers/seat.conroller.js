const { Op } = require("sequelize");
const { Seat } = require("../models");
const { ValidateSeat } = require("../validation/seat.validation");
// CREATE
exports.createSeat = async (req, res) => {

const { error } = ValidateSeat(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const {
      sector,
      row_number,
      number,
      venue_id,
      seat_type_id,
      location_in_schema,
    } = req.body;

    const newSeat = await Seat.create({
      sector,
      row_number,
      number,
      venue_id,
      seat_type_id,
      location_in_schema,
    });

    res.status(201).send(newSeat);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// GET ALL
exports.getAllSeats = async (req, res) => {
  try {
    const seats = await Seat.findAll();

    res.status(200).send(seats);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// GET BY ID
exports.getSeatById = async (req, res) => {
  try {
    const { id } = req.params;

    const seat = await Seat.findByPk(id);

    if (!seat) {
      return res.status(404).send({
        message: "Seat not found",
      });
    }

    res.status(200).send(seat);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// UPDATE
exports.updateSeat = async (req, res) => {
  try {
    const { error } = ValidateSeat(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    const { id } = req.params;

    const seat = await Seat.findByPk(id);

    if (!seat) {
      return res.status(404).send({
        message: "Seat not found",
      });
    }

    await seat.update(req.body);

    res.status(200).send(seat);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

// DELETE
exports.deleteSeat = async (req, res) => {
  try {
    const { id } = req.params;

    const seat = await Seat.findByPk(id);

    if (!seat) {
      return res.status(404).send({
        message: "Seat not found",
      });
    }

    await seat.destroy();

    res.status(200).send({
      message: "Seat deleted successfully",
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

