const { Op } = require("sequelize");
const { ValidateTypes } = require("../validation/types.validation");
const { types, VenueType } = require("../models");

// CREATE
exports.createTypes = async (req, res) => {
  try {
    const { error } = ValidateTypes(req.body);
    if (error) {
      return res.status(400).send(error.details[0].message);
    }

    const { name } = req.body;

    const existing = await types.findOne({
      where: { name },
    });

    if (existing) {
      return res.status(409).json({
        message: "Bu tur allaqachon mavjud",
      });
    }

    const newType = await types.create({ name });

    res.status(201).json(newType);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL
exports.getTypes = async (req, res) => {
  try {
    const data = await types.findAll();

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET BY ID
exports.getTypesById = async (req, res) => {
  try {
    const type = await types.findByPk(req.params.id, {
      include: [
        {
          model: VenueType,
          as: "venueTypes",
        },
      ],
    });

    if (!type) {
      return res.status(404).json({
        message: "Tur topilmadi",
      });
    }

    res.status(200).json(type);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE
exports.updateTypes = async (req, res) => {
  try {
    const { error } = ValidateTypes(req.body);
    if (error) {
      return res.status(400).send(error.details[0].message);
    }

    const type = await types.findByPk(req.params.id);

    if (!type) {
      return res.status(404).json({
        message: "Tur topilmadi",
      });
    }

    await type.update(req.body);

    res.status(200).json(type);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
exports.deleteTypes = async (req, res) => {
  try {
    const type = await types.findByPk(req.params.id);

    if (!type) {
      return res.status(404).json({
        message: "Tur topilmadi",
      });
    }

    await type.destroy();

    res.status(200).json({
      message: "Tur o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};