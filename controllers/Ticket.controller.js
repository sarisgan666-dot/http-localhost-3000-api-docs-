const { Op } = require("sequelize");
const { Ticket,Event,Seat,ticketStatus   } = require("../models");
const { ValidateTicket } = require("../validation/Ticket.validation");

// Create Ticket
exports.createTicket = async (req, res) => {
  try {
  const { error } = ValidateTicket(req.body);
  if (error) return res.status(400).send(error.details[0].message);


    const { event_id, seat_id, price, servise_fee, status_id, ticket_type } =
      req.body;

    const existingTicket = await Ticket.findOne({
      where: {
        seat_id,
        event_id,
      },
    });

    if (existingTicket) {
      return res.status(409).json({
        message: "Bu ticket mavjud",
      });
    }

    const ticket = await Ticket.create({
      event_id,
      seat_id,
      price,
      servise_fee,
      status_id,
      ticket_type,
    });

    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Tickets
exports.getTickets = async (req, res) => {
  try {
    const tickets = await Ticket.findAll();

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id, {
      include: [
        {
          model: Event,
          as: "event",
        },
        {
          model: Seat,
          as: "seat",
        },
        {
          model: ticketStatus,
          as: "status", // ✅ FIXED
        },
      ],
    });

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket topilmadi",
      });
    }

    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Update Ticket
exports.updateTicket = async (req, res) => {
  try {
    const { error } = ValidateTicket(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const ticket = await Ticket.findByPk(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket topilmadi",
      });
    }

    await ticket.update(req.body);

    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Ticket
exports.deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket topilmadi",
      });
    }

    await ticket.destroy();

    res.status(200).json({
      message: "Ticket o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search Ticket
exports.searchTicket = async (req, res) => {
  try {
    const { query } = req.query;

    const tickets = await Ticket.findAll({
      where: {
        event_id: {
          [Op.iLike]: `%${query}%`,
        },
      },
    });

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
