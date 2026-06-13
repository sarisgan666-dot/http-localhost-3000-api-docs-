const { Op } = require("sequelize");
const { HumanCategory } = require("../models");
const { ValidateHuman } = require("../validation/human.validation");

// Create Human
exports.createHuman = async (req, res) => {
  try {
  const { error } = ValidateHuman(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const { name, start_age, finish_age, gender } = req.body;

    const existingHuman = await HumanCategory.findOne({
      where: { name, start_age, finish_age, gender },
    });

    if (existingHuman) {
      return res.status(409).json({ message: "Bu human allaqachon mavjud" });
    }

    const human = await HumanCategory.create({
      name,
      start_age,
      finish_age,
      gender,
    });

    res.status(201).json(human);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Human
exports.getHuman = async (req, res) => {
  try {
    const humans = await HumanCategory.findAll();

    res.status(200).json(humans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Human By ID
exports.getHumanById = async (req, res) => {
  try {
    const human = await HumanCategory.findByPk(req.params.id);

    if (!human) {
      return res.status(404).json({ message: "Human topilmadi" });
    }

    res.status(200).json(human);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Human
exports.updateHuman = async (req, res) => {
  try {
    const { error } = ValidateHuman(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const human = await HumanCategory.findByPk(req.params.id);

    if (!human) {
      return res.status(404).json({ message: "Human topilmadi" });
    }

    await human.update(req.body);

    res.status(200).json(human);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Human
exports.deleteHuman = async (req, res) => {
  try {
    const human = await HumanCategory.findByPk(req.params.id);

    if (!human) {
      return res.status(404).json({ message: "Human topilmadi" });
    }

    await human.destroy();

    res.status(200).json({ message: "Human o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  } 
};

// Search Human  (ticket_id bo'yicha)
exports.searchHuman = async (req, res) => {
  try {
    const { query } = req.query;

    const humans = await HumanCategory.findAll({
      where: {
        ticket_id: {
          [Op.iLike]: `%${query}%`,
        },
      },
    });

    res.status(200).json(humans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
