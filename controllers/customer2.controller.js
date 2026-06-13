const {
  Customer2,
  Customer,
  Region,
  District,
} = require("../models");
const { ValidateCustomer2 } = require("../validation/customer2.validation");

// Create customer
exports.createCustomer2 = async (req, res) => {
  try {
  const { error } = ValidateCustomer2(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const {
      customer_id,
      name,
      region_id,
      district_id,
      street,
      house,
      flat,
      location,
      post_index,
      info,
    } = req.body;

    const existingCustomer = await Customer2.findOne({
      where: { customer_id },
    });

    if (existingCustomer) {
      return res.status(409).json({
        message: "Bu mijoz mavjud",
      });
    }

    const customer = await Customer2.create({
      customer_id,
      name,
      region_id,
      district_id,
      street,
      house,
      flat,
      location,
      post_index,
      info,
    });

    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get all customers
exports.getAllCustomer2 = async (req, res) => {
  try {
    const customers = await Customer2.findAll();

    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get customer by ID
exports.getCustomer2ById = async (req, res) => {
  try {
    const customer = await Customer2.findByPk(req.params.id,{
      include: [
  {
    model: Customer,
    as: "customer",
  },
  {
    model: Region,
    as: "region",
  },
  {
    model: District,
    as: "district",
  }
]
    });

    if (!customer) {
      return res.status(404).json({
        message: "Mijoz topilmadi",
      });
    }

    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update customer
exports.updateCustomer2 = async (req, res) => {
  try {
    const { error } = ValidateCustomer2(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const customer = await Customer2.findByPk(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Mijoz topilmadi",
      });
    }

    await customer.update(req.body);

    res.status(200).json({
      message: "Mijoz yangilandi",
      customer,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete customer
exports.deleteCustomer2 = async (req, res) => {
  try {
    const customer = await Customer2.findByPk(req.params.id);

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
    res.status(500).json({
      message: error.message,
    });
  }
};
