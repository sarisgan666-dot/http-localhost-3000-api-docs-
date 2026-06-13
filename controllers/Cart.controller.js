const { Op } = require("sequelize");
const { Cart, Customer, TicketStatus } = require("../models");

// CREATE CART
exports.createCart = async (req, res) => {
  try {
    const { customer_id, status_id } = req.body;

    const cart = await Cart.create({
      customer_id,
      status_id,
    });

    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL CARTS (NO INCLUDE)
exports.getCarts = async (req, res) => {
  try {
    const carts = await Cart.findAll({
      include: [
        {
          model: Customer,
          as: "customer",
        },
        {
          model: TicketStatus,
          as: "status",
        },
      ],
    });

    res.status(200).send(carts);
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};

// GET BY ID (WITH INCLUDE ONLY HERE)
exports.getCartById = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id, {
      include: [
        {
          model: Customer,
          as: "customer",
        },
        {
          model: TicketStatus,
          as: "status",
        },
      ],
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart topilmadi",
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
exports.updateCart = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id);

    if (!cart) {
      return res.status(404).json({ message: "Cart topilmadi" });
    }

    await cart.update(req.body);

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
exports.deleteCart = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id);

    if (!cart) {
      return res.status(404).json({ message: "Cart topilmadi" });
    }

    await cart.destroy();

    res.status(200).json({ message: "Cart o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SEARCH
exports.searchCart = async (req, res) => {
  try {
    const { query } = req.query;

    const carts = await Cart.findAll({
      where: {
        id: {
          [Op.like]: `%${query}%`,
        },
      },
    });

    res.status(200).json(carts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};