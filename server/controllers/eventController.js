const Event = require("../models/Event.js");

exports.getAllEvents = async ( req, res ) => {
    try {
        const filter = {};
        if (req.query.category) {
            filter.category = req.query.category;
        }
        // if (req.query.date) {
        //     filter.date = { $gte: new Date(req.query.date) };
        // }
        if (req.query.location) {
            filter.location = req.query.location;
        }
        const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
        if (search) {
            const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            filter.title = { $regex: escapedSearch, $options: 'i' };
        }
        if (req.query.ticketPrice) {
            filter.ticketPrice = { $lte: parseFloat(req.query.ticketPrice) };
        }
        const events = await Event.find(filter);
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getEventById = async ( req, res ) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createEvent = async ( req, res ) => {
    const {title, description, date, location, category, totalSeats, ticketPrice, image, createdBy} = req.body;
    try {
        const event = await Event.create({
            title,
            description,
            date,
            location,
            category,
            totalSeats,
            ticketPrice,
            image,
            createdBy
        });
        res.status(201).json(event);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateEvent = async ( req, res ) => {
    const {title, description, date, location, category, totalSeats, availableSeats, ticketPrice, image} = req.body;
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }
        res.json(event);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteEvent = async ( req, res ) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }
        res.json({ message: "Event deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


