const { Op } = require("sequelize");
const { types, VenueType, Venue } = require("../models");
const { ValidateVenueType } = require("../validation/venuetype.validation");

// Create Human
exports.createVenueType = async (req, res) => {
  const { error } = ValidateVenueType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const { venueId, typeId } = req.body;


    const existingVenueType = await VenueType.findOne({
      where: { venueId, typeId },
    });

    if (existingVenueType) {
      return res.status(409).json({ message: "Bu venue type allaqachon mavjud" });
    }

    const venueType = await VenueType.create({
      venueId,
      typeId
    });

    res.status(201).json(venueType);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Get All VenueTypes
exports.getVenueTypes = async (req, res) => {
  try {
    const venueTypes = await VenueType.findAll();

    res.status(200).json(venueTypes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get VenueType By ID
exports.getVenueTypeById = async (req, res) => {
  try {
    const venueType = await VenueType.findByPk(req.params.id,{
      include:[
        {
          model: Venue,
          as: "venue",
        },
        {
          model: types,
          as: "type",
        },
      ],
    });

    if (!venueType) {
      return res.status(404).json({ message: "VenueType topilmadi" });
    }

    res.status(200).json(venueType);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update VenueType
exports.updateVenueType = async (req, res) => {
  const { error } = ValidateVenueType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venueType = await VenueType.findByPk(req.params.id);

    if (!venueType) {
      return res.status(404).json({ message: "VenueType topilmadi" });
    }

    await venueType.update(req.body);

    res.status(200).json(venueType);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete VenueType
exports.deleteVenueType = async (req, res) => {
  const { error } = ValidateVenueType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venueType = await VenueType.findByPk(req.params.id);

    if (!venueType) {
      return res.status(404).json({ message: "VenueType topilmadi" });
    }

    await venueType.destroy();

    res.status(200).json({ message: "VenueType o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
