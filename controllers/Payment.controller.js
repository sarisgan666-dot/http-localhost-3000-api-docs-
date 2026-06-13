const { Op } = require("sequelize");
const { Payment } = require("../models");
const { ValidatePayment } = require("../validation/payment.validation");

exports.createPayment = async (req, res) => {
  try {
    
     const { error } = ValidatePayment(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const { name } = req.body;
    const existingPayment = await Payment.findOne({
      where: { name },
    });
    if (existingPayment) {
      return res.status(409).json({ message: "Bu payment mavjud" });
    }
    const payment = await Payment.create({ name });
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.findAll();
    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findByPk(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: "Payment topilmadi" });
    }

    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePayment = async (req, res) => {
  try {
  const { error } = ValidatePayment(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const payment = await Payment.findByPk(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: "Payment topilmadi" });
    }

    await payment.update(req.body);

    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByPk(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: "Payment topilmadi" });
    }

    await payment.destroy();

    res.status(200).json({ message: "Payment o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchPayment = async (req, res) => {
  try {
    const { query } = req.query;

    const payments = await Payment.findAll({
      where: {
        name: {
          [Op.iLike]: `%${query}%`,
        },
      },
    });

    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
