const { Op } = require("sequelize");
const { VenuePhoto, Venue } = require("../models");
const { ValidateVenuePhoto } = require("../validation/VenuePhoto.validation");

// Create Human
exports.createVenuePhoto = async (req, res) => {
  try {
    const { error } = ValidateVenuePhoto(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const { venueId, url } = req.body;


    const existingVenuePhoto = await VenuePhoto.findOne({
      where: { venueId, url },
    });

    if (existingVenuePhoto) {
      return res.status(409).json({ message: "Bu venue photo allaqachon mavjud" });
    }

    const venuePhoto = await VenuePhoto.create({
      venueId,
      url
    });

    res.status(201).json(venuePhoto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Get All VenuePhotos
exports.getVenuePhotos = async (req, res) => {
  try {
    const venuePhotos = await VenuePhoto.findAll();

    res.status(200).json(venuePhotos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get VenuePhoto By ID
exports.getVenuePhotoById = async (req, res) => {
  try {
    const venuePhoto = await VenuePhoto.findByPk(req.params.id,{
      include:[
        {
          model: Venue,
          as: "venue",
        },
      ],
    });

    if (!venuePhoto) {
      return res.status(404).json({ message: "VenuePhoto topilmadi" });
    }

    res.status(200).json(venuePhoto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update VenuePhoto
exports.updateVenuePhoto = async (req, res) => {
  try {
    const { error } = ValidateVenuePhoto(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const venuePhoto = await VenuePhoto.findByPk(req.params.id);

    if (!venuePhoto) {
      return res.status(404).json({ message: "VenuePhoto topilmadi" });
    }

    await venuePhoto.update(req.body);

    res.status(200).json(venuePhoto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete VenuePhoto
exports.deleteVenuePhoto = async (req, res) => {
  try {
    const venuePhoto = await VenuePhoto.findByPk(req.params.id);

    if (!venuePhoto) {
      return res.status(404).json({ message: "VenuePhoto topilmadi" });
    }

    await venuePhoto.destroy();

    res.status(200).json({ message: "VenuePhoto o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
