const { Op } = require("sequelize");
const { cusCart, Customer } = require("../models");
const { ValidateCusCart } = require("../validation/cusCart.validation");

// Create cusCart
exports.createCusCart = async (req, res) => {
  try {
    const { error } = ValidateCusCart(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const {
      customer_id,
      name,
      phone,
      number,
      year,
      month,
      is_active,
      is_main,
    } = req.body;

    // check customer exists
    const customer = await Customer.findByPk(customer_id);
    if (!customer) {
      return res.status(400).json({
        message: "customer_id topilmadi",
      });
    }

    // check duplicate card
    const existingCart = await cusCart.findOne({
      where: { number },
    });

    if (existingCart) {
      return res.status(409).json({
        message: "Bu karta allaqachon mavjud",
      });
    }

    const cart = await cusCart.create({
      customer_id,
      name,
      phone,
      number,
      year,
      month,
      is_active,
      is_main,
    });

    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get all cusCarts (with include like Bookingcart)
exports.getCusCarts = async (req, res) => {
  try {
    const carts = await cusCart.findAll({
      include: [
        {
          model: Customer,
          as: "customer",
        },
      ],
    });

    res.status(200).json(carts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get by ID (with include)
exports.getCusCartById = async (req, res) => {
  try {
    const cart = await cusCart.findByPk(req.params.id, {
      include: [
        {
          model: Customer,
          as: "customer",
        },
      ],
    });

    if (!cart) {
      return res.status(404).json({
        message: "Karta topilmadi",
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update cusCart
exports.updateCusCart = async (req, res) => {
  try {
    const { error } = ValidateCusCart(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const cart = await cusCart.findByPk(req.params.id);

    if (!cart) {
      return res.status(404).json({
        message: "Karta topilmadi",
      });
    }

    await cart.update(req.body);

    const updatedCart = await cusCart.findByPk(req.params.id, {
      include: [
        {
          model: Customer,
          as: "customer",
        },
      ],
    });

    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete cusCart
exports.deleteCusCart = async (req, res) => {
  try {
    const cart = await cusCart.findByPk(req.params.id);

    if (!cart) {
      return res.status(404).json({
        message: "Karta topilmadi",
      });
    }

    await cart.destroy();

    res.status(200).json({
      message: "Karta o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Search cusCart
exports.searchCusCart = async (req, res) => {
  try {
    const { query } = req.query;

    const carts = await cusCart.findAll({
      where: {
        name: {
          [Op.iLike]: `%${query}%`,
        },
      },
      include: [
        {
          model: Customer,
          as: "customer",
        },
      ],
    });

    res.status(200).json(carts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};