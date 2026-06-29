const express      = require('express');
const router       = express.Router();
const Registration = require('../models/Registration');
const Event        = require('../models/Event');

// POST register for an event
router.post('/', async (req, res) => {
  try {
    const { eventId, userName, userEmail } = req.body;

    // Check event exists
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    // Check capacity
    const count = await Registration.countDocuments({ eventId, status: 'confirmed' });
    if (count >= event.capacity)
      return res.status(400).json({ success: false, message: 'Event is fully booked' });

    // Prevent duplicate registration
    const exists = await Registration.findOne({ eventId, userEmail, status: 'confirmed' });
    if (exists)
      return res.status(400).json({ success: false, message: 'Already registered' });

    const registration = new Registration({ eventId, userName, userEmail });
    await registration.save();
    res.status(201).json({ success: true, data: registration });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// GET all registrations for a user (by email)
router.get('/user/:email', async (req, res) => {
  try {
    const registrations = await Registration.find({ userEmail: req.params.email })
                                            .populate('eventId');
    res.json({ success: true, data: registrations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET all registrations for an event
router.get('/event/:eventId', async (req, res) => {
  try {
    const registrations = await Registration.find({
      eventId: req.params.eventId,
      status: 'confirmed'
    });
    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH cancel a registration
router.patch('/:id/cancel', async (req, res) => {
  try {
    const reg = await Registration.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    if (!reg) return res.status(404).json({ success: false, message: 'Registration not found' });
    res.json({ success: true, message: 'Registration cancelled', data: reg });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;