const { Event,EventType,HumanCategory,lang,Venue } = require("../models");
const { ValidateEvent ,  } = require("../validation/event.validation");

// Create event
exports.createEvent = async (req, res) => {
  try {
const { error } = ValidateEvent(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const {
      name,
      photo,
      start_date,
      start_time,
      finish_date,
      finish_time,
      info,
      event_type_id,
      human_category_id,
      venue_id,
      lang_id,
      release_date,
    } = req.body;

    const existingEvent = await Event.findOne({
      where: { name },
    });

    if (existingEvent) {
      return res.status(409).json({
        message: "Bu hodisa mavjud",
      });
    }

    const event = await Event.create({
      name,
      photo,
      start_date,
      start_time,
      finish_date,
      finish_time,
      info,
      event_type_id,
      human_category_id,
      venue_id,
      lang_id,
      release_date,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get all events
exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.findAll();

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get event by ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [
        {
          model: EventType,
          as: "eventType",
        },
        {
          model: HumanCategory,
          as: "humanCategory",
        },
        {
          model: lang,
          as: "lang",
        },
        {
          model: Venue,
          as: "venue",
        },
      ],
    });

    if (!event) {
      return res.status(404).json({
        message: "Hodisa topilmadi",
      });
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update event
exports.updateEvent = async (req, res) => {
  try {
    
    const { error } = ValidateEvent(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    const event = await Event.findByPk(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Hodisa topilmadi",
      });
    }

    await event.update(req.body);

    res.status(200).json({
      message: "Hodisa yangilandi",
      event,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete event
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Hodisa topilmadi",
      });
    }

    await event.destroy();

    res.status(200).json({
      message: "Hodisa o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
