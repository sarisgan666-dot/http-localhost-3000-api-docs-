const { Op } = require("sequelize");
const { Lang } = require("../models");
const { ValidateLang } = require("../validation/lang.validation");

// Create Human
exports.createLang = async (req, res) => {
  try {
    const { error } = ValidateLang(req.body);
    if (error) {
      return res.status(400).send(error.details[0].message);
    }

    const { name } = req.body;

    const existingLang = await Lang.findOne({
      where: { name },
    });

    if (existingLang) {
      return res.status(409).json({ message: "Bu til allaqachon mavjud" });
    }

    const lang = await Lang.create({
      name,
    });

    res.status(201).json(lang);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Get All Langs
exports.getLangs = async (req, res) => {
  try {
    const langs = await Lang.findAll();

    res.status(200).json(langs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Lang By ID
exports.getLangById = async (req, res) => {
  try {
    const lang = await Lang.findByPk(req.params.id);

    if (!lang) {
      return res.status(404).json({ message: "Lang topilmadi" });
    }

    res.status(200).json(lang);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Lang
exports.updateLang = async (req, res) => {
  try {
    const { error } = ValidateLang(req.body);
    if (error) {
      return res.status(400).send(error.details[0].message);
    }

    const lang = await Lang.findByPk(req.params.id);

    if (!lang) {
      return res.status(404).json({ message: "Lang topilmadi" });
    }

    await lang.update(req.body);

    res.status(200).json(lang);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Lang
exports.deleteLang = async (req, res) => {
  try {
    const lang = await Lang.findByPk(req.params.id);

    if (!lang) {
      return res.status(404).json({ message: "Lang topilmadi" });
    }

    await lang.destroy();

    res.status(200).json({ message: "Lang o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
