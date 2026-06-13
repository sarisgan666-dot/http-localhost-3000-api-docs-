const { Op } = require("sequelize");

const {
  Booking,
  Customer,
  Cart,
  Payment,
  Delivery,
  TicketStatus,
} = require("../models");

const { ValidateBookingcart } = require("../validation/Bookingcart.validation");


// Create Bookingcart
exports.createBookingcart = async (req, res) => {
  try {
    const { error } = ValidateBookingcart(req.body);

    if (error) {
      return res.status(400).send(error.details[0].message);
    }

    const {
      cart_id,
      customer_id,
      createdAt,
      finished,
      finishedAt,
      payment_method_id,
      delivery_method_id,
      discount_coupon_id,
      status_id,
    } = req.body;

    const customer = await Customer.findByPk(customer_id);
    if (!customer) {
      return res.status(400).json({ message: "customer_id topilmadi" });
    }

    const resolvedStatusId = await resolveStatusId(status_id);
    if (resolvedStatusId == null) {
      const availableStatuses = await getAvailableStatuses();
      return res.status(400).json({
        message: "status_id topilmadi",
        hint: "id yoki pending | confirmed | cancelled yuboring",
        availableStatuses,
      });
    }

    if (cart_id != null) {
      const cart = await Cart.findByPk(cart_id);
      if (!cart) {
        return res.status(400).json({ message: "cart_id topilmadi" });
      }
    }

    if (payment_method_id != null) {
      const payment = await Payment.findByPk(payment_method_id);
      if (!payment) {
        return res.status(400).json({ message: "payment_method_id topilmadi" });
      }
    }

    if (delivery_method_id != null) {
      const delivery = await Delivery.findByPk(delivery_method_id);
      if (!delivery) {
        return res.status(400).json({ message: "delivery_method_id topilmadi" });
      }
    }

    const bookingcart = await Booking.create({
      cart_id,
      customer_id,
      createdAt,
      finished,
      finishedAt,
      payment_method_id,
      delivery_method_id,
      discount_coupon_id,
      status_id: resolvedStatusId,
    });

    res.status(201).json(bookingcart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Get All Bookingcarts
exports.getBookingcarts = async (req, res) => {
  try {
    const bookingcarts = await Booking.findAll();

    res.status(200).json(bookingcarts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Get Bookingcart By ID
exports.getBookingcartById = async (req, res) => {
  try {
    const bookingcart = await Booking.findByPk(req.params.id,{
      include:[
        {
          model : Customer,
          as : "customer",
        },
        {
          model : Cart,
          as : "cart",
        },
        {
          model : Payment,
          as : "paymentMethod",
        },
        {
          model : Delivery,
          as : "deliveryMethod",
        },
        {
          model: TicketStatus,
          as: "status",
        },
      ],
    });
    

    if (!bookingcart) {
      return res.status(404).json({
        message: "Bookingcart topilmadi",
      });
    }

    res.status(200).json(bookingcart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Update Bookingcart
exports.updateBookingcart = async (req, res) => {
  try {
    const { error } = ValidateBookingcart(req.body);

    if (error) {
      return res.status(400).send(error.details[0].message);
    }

    const bookingcart = await Booking.findByPk(req.params.id);

    if (!bookingcart) {
      return res.status(404).json({
        message: "Bookingcart topilmadi",
      });
    }

    await bookingcart.update(req.body);

    const updatedBookingcart = await Booking.findByPk(req.params.id,{
    include:[
      {
        model : Customer,
        as : "customer",
      },
      {
        model : Cart,
        as : "cart",
      },
        {
          model: Payment,
          as: "paymentMethod",
        },
        {
          model: Delivery,
          as: "deliveryMethod",
        },
        {
          model: TicketStatus,
          as: "status",
        },
      ],
    });

    res.status(200).json(updatedBookingcart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



exports.deleteBookingcart = async (req, res) => {
  try {
    const bookingcart = await Booking.findByPk(req.params.id);

    if (!bookingcart) {
      return res.status(404).json({
        message: "Bookingcart topilmadi",
      });
    }

    await bookingcart.destroy();

    res.status(200).json({
      message: "Bookingcart o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// Search Bookingcart
exports.searchBookingcart = async (req, res) => {
  try {
    const { query } = req.query;

    const bookingcarts = await Booking.findAll({
      where: {
        customer_id: {
          [Op.iLike]: `%${query}%`,
        },
      },

    
    });

    res.status(200).json(bookingcarts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};