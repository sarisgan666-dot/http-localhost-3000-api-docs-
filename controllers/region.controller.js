const { Region } = require("../models");
const { ValidateRegion } = require("../validation/region.validation");

exports.createRegion = async (req, res) => {
  try {
  const { error } = ValidateRegion(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const { name } = req.body;

    const existingRegion = await Region.findOne({ where: { name } });

    if (existingRegion) {
      return res.status(409).json({ message: "Bu region allaqachon mavjud" });
    }

    const region = await Region.create({ name });
    res.status(201).json(region);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRegions = async (req, res) => {
  try {
    const regions = await Region.findAll();
    res.status(200).json(regions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRegionById = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id);
    if (!region) {
      return res.status(404).json({ message: "Region topilmadi" });
    }

    res.status(200).json(region);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRegion = async (req, res) => {
  try {
    const { error } = ValidateRegion(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const region = await Region.findByPk(req.params.id);

    if (!region) {
      return res.status(404).json({ message: "Region topilmadi" });
    }

    await region.update(req.body);
    res.status(200).json(region);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteRegion = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id);

    if (!region) {
      return res.status(404).json({ message: "Region topilmadi" });
    }

    await region.destroy();
    res.status(200).json({ message: "Region o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
