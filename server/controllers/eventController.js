const Event = require("../models/Event");

exports.getAllEvent = async (req, res) => {
  try {
    const filters = {};

    if (req.query.search) {
      filters.title = { $regex: req.query.search, $options: "i" };
    }

    if (req.query.category) {
      filters.category = req.query.category;
    }

    if (req.query.ticketPrice) {
      filters.ticketPrice = req.query.ticketPrice;
    }

    if (req.query.location) {
      filters.location = req.query.location;
    }

    const events = await Event.find(filters);
    res.json(events);
  } catch (err) {
    console.error("Error in getAllEvent:", err);
    res.status(500).json({ err: err.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ err: "Event not found" });
    }
    res.json(event);
  } catch (err) {
    console.error("Error in getEventById:", err);
    res.status(500).json({ err: err.message });
  }
};

exports.createEvent = async (req, res) => {
  const {
    title,
    description,
    discription,
    date,
    location,
    category,
    totalSeats,
    ticketPrice,
    image,
    imageUrl,
  } = req.body;

  try {
    const event = await Event.create({
      title,
      discription: discription || description,
      date,
      location,
      category,
      totalSeats: Number(totalSeats),
      availableSeats: Number(totalSeats),
      ticketPrice: Number(ticketPrice),
      imageUrl: imageUrl || image || "https://unsplash.com",
      createdAtBy: req.user._id || req.user.id,
    });
    res.status(201).json(event);
  } catch (err) {
    console.error("Error in createEvent:", err);
    res.status(500).json({ err: err.message });
  }
};


exports.updateEvent = async (req, res) => {
  const {
    title,
    discription,
    date,
    location,
    category,
    totalSeats,
    ticketPrice,
    imageUrl,
  } = req.body;

  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      {
        title,
        discription,
        date,
        location,
        category,
        totalSeats,
        ticketPrice,
        imageUrl,
      },
      { new: true },
    );
    if (!event) return res.status(404).json({ err: "Event not found" });
    res.json(event);
  } catch (err) {
    console.error("Error in updateEvent:", err);
    res.status(500).json({ err: err.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ err: "Event not found" });
    }
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    console.error("Error in deleteEvent:", err);
    res.status(500).json({ err: err.message });
  }
};
