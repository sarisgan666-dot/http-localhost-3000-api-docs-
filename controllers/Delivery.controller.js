const { Op } = require("sequelize");
const { Delivery, Bookingcart } = require("../models");
const { ValidateDelivery } = require("../validation/Delivery.validation");

// Create Delivery
exports.createDelivery = async (req, res) => {
  try {
        const { error } = ValidateDelivery(req.body);
  if (error) return res.status(400).send(error.details[0].message);

    const { name } = req.body;

    const existingDelivery = await Delivery.findOne({
      where: { name },
    });

    if (existingDelivery) {
      return res
        .status(409)
        .json({ message: "Bu delivery mavjud" });
    }

    const delivery = await Delivery.create({ name });

    res.status(201).json(delivery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Deliveries
exports.getDeliveries = async (req, res) => {
  try {
    const deliveries = await Delivery.findAll();

    res.status(200).json(deliveries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Delivery By ID
exports.getDeliveryById = async (req, res) => {
  try {
    const delivery = await Delivery.findByPk(req.params.id);

    if (!delivery) {
      return res
        .status(404)
        .json({ message: "Delivery topilmadi" });
    }

    res.status(200).json(delivery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Delivery
exports.updateDelivery = async (req, res) => {
  try {
    const { error } = ValidateDelivery(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const delivery = await Delivery.findByPk(req.params.id);

    if (!delivery) {
      return res
        .status(404)
        .json({ message: "Delivery topilmadi" });
    }

    await delivery.update(req.body);

    res.status(200).json(delivery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findByPk(req.params.id);

    if (!delivery) {
      return res.status(404).send("Delivery not found");
    }
     

    await delivery.destroy();

    res.status(200).send("Delivery deleted");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Search Delivery
exports.searchDelivery = async (req, res) => {
  try {
    const { query } = req.query;

    const deliveries = await Delivery.findAll({
      where: {
        name: {
          [Op.iLike]: `%${query}%`,
        },
      },
    });

    res.status(200).json(deliveries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};