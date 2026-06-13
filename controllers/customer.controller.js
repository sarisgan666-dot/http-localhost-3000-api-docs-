const { Op } = require("sequelize");
const {
  Customer,
  cusCart,
  Bookingcart,
  CustomerAddress,
  Cart,
} = require("../models");
const { ValidateCustomer } = require("../validation/customer.validation");

// Create customer
exports.createCustomer = async (req, res) => {
  try {
    const { error } = ValidateCustomer(req.body);
  if (error) return res.status(400).send(error.details[0].message);

    const { name, email, address } = req.body;

    const existingCustomer = await Customer.findOne({
      where: { email },
    });

    if (existingCustomer) {
      return res.status(409).json({
        message: "Bu mijoz mavjud",
      });
    }

    const customer = await Customer.create({
      name,
      email,
      address,
    });

    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All customers
exports.getCustomer = async (req, res) => {
  try {
    const carts = await Customer.findAll();

    res.status(200).json(carts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get customer By ID
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id,{
      include: [
        { model: cusCart, as: "cards" },
        { model: CustomerAddress, as: "addresses" },
        { model: Cart, as: "carts" },
        { model: Bookingcart, as: "bookings" },
      ],
    });

    if (!customer) {
      return res.status(404).json({
        message: "Mijoz topilmadi",
      });
    }

    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const { error } = ValidateCustomer(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const customer = await Customer.findByPk(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Mijoz topilmadi",
      });
    }

    await customer.update(req.body);

    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Mijoz topilmadi",
      });
    }

    await customer.destroy();

    res.status(200).json({
      message: "Mijoz o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Search customer

