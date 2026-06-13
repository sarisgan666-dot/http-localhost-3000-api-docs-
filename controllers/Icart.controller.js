const { Op } = require("sequelize");
const { Icart } = require("../models");
const { ValidateIcart } = require("../validation/Icart.validation");

// Create Icart
exports.createIcart = async (req, res) => {
  try {
  const { error } = ValidateIcart(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const { ticket_id, cart_id } = req.body;


    const existingIcart = await Icart.findOne({
      where: { ticket_id, cart_id },
    });

    if (existingIcart) {
      return res
        .status(409)
        .json({ message: "Bu ticket allaqachon savatga qo'shilgan" });
    }

    const icart = await Icart.create({ ticket_id, cart_id });

    res.status(201).json(icart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Icarts
exports.getIcarts = async (req, res) => {
  try {
    const icarts = await Icart.findAll();

    res.status(200).json(icarts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Icart By ID
exports.getIcartById = async (req, res) => {
  try {
    const icart = await Icart.findByPk(req.params.id,{
include: [
  {
    model: Ticket,
    as: "ticket",
  },
  {
    model: Cart,
    as: "cart",
  }
]
    });

    if (!icart) {
      return res.status(404).json({ message: "Icart topilmadi" });
    }

    res.status(200).json(icart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Icart
exports.updateIcart = async (req, res) => {
  try {
    const { error } = ValidateIcart(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const icart = await Icart.findByPk(req.params.id);

    if (!icart) {
      return res.status(404).json({ message: "Icart topilmadi" });
    }

    await icart.update(req.body);

    res.status(200).json(icart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Icart
exports.deleteIcart = async (req, res) => {
  try {
    const icart = await Icart.findByPk(req.params.id);

    if (!icart) {
      return res.status(404).json({ message: "Icart topilmadi" });
    }

    await icart.destroy();

    res.status(200).json({ message: "Icart o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search Icart (ticket_id bo'yicha)
exports.searchIcart = async (req, res) => {
  try {
    const { query } = req.query;

    const icarts = await Icart.findAll({
      where: {
        ticket_id: {
          [Op.iLike]: `%${query}%`,
        },
      },
    });

    res.status(200).json(icarts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
