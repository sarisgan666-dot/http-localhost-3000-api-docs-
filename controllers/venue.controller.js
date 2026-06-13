const { Op } = require("sequelize");
const { Venue, Region, District } = require("../models");
const { ValidateVenue } = require("../validation/venue..validation");
// Create Human
exports.createVenue = async (req, res) => {
  const { error } = ValidateVenue(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const { name, address, location, site, phone, schema, regionId, districtId } = req.body;


    const existingVenue = await Venue.findOne({
      where: { name, address, location, site, phone, schema, regionId, districtId },
    });

    if (existingVenue) {
      return res.status(409).json({ message: "Bu venue allaqachon mavjud" });
    }

    const venue = await Venue.create({
      name,
      address,
      location,
      site,
      phone,
      schema,
      regionId,
      districtId,
    });

    res.status(201).json(venue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Venues
exports.getVenues = async (req, res) => {
  try {
    const venues = await Venue.findAll();

    res.status(200).json(venues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Venue By ID
exports.getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findByPk(req.params.id,{
      include:[
        {
          model: Region,
          as: "region",
        },
        {
          model: District,
          as: "district",
        },
      ],
    });

    if (!venue) {
      return res.status(404).json({ message: "Venue topilmadi" });
    }

    res.status(200).json(venue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Venue
exports.updateVenue = async (req, res) => {
  try {
    const { error } = ValidateVenue(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const venue = await Venue.findByPk(req.params.id);

    if (!venue) {
      return res.status(404).json({ message: "Venue topilmadi" });
    }

    await venue.update(req.body);

    res.status(200).json(venue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Venue
exports.deleteVenue = async (req, res) => {
  try {
    const venue = await Venue.findByPk(req.params.id);

    if (!venue) {
      return res.status(404).json({ message: "Venue topilmadi" });
    }

    await venue.destroy();

    res.status(200).json({ message: "Venue o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search Venue  (ticket_id bo'yicha)
exports.searchVenue = async (req, res) => {
  try {
    const { query } = req.query;

    const venues = await Venue.findAll({
      where: {
        ticket_id: {
          [Op.iLike]: `%${query}%`,
        },
      },
    });

    res.status(200).json(venues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
