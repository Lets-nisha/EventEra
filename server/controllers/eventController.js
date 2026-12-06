const Event = require("../models/Event");

exports.getAllEvent = async (req, res) => {
  try {
    const filters = {};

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
    res.status(500).json({ err: err.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.fineById(req.params.id);
    if (!event) {
      return res.status(404).json({ err: "Event not fount" });
    }
    res.json(event);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};

exports.createEvent = async (req, res) => {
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
    const event = await Event.create({
      title,
      discription,
      date,
      location,
      category,
      totalSeats,
      ticketPrice,
      imageUrl,
    });
    res.status(201).json(event);
  } catch (err) {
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
    const event = await Event.fineByIdAndUpdate(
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
    res.status(500).json({ err: err.message });
  }
};


exports.deleteEvent = async (req, res)=>{
    try{
        const event = await Event.findByIdAndDelete(req.params.id);
        if(!event){
            return res.status(404).json({err: "Event not found" });
        }
        res.json({message: " Event deleted successfully"});
    }catch(err){
    res.status(500).json({ err: err.message });

    }
}