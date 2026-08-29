const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' })
      .select('name email specialization experience fee availableDays availableTime');
    res.json(doctors);
  } catch (error) {
    res.status(500);
    res.json({ message: error.message });
  }
});

// @desc    Get single doctor
// @route   GET /api/doctors/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const doctor = await User.findById(req.params.id)
      .select('name email specialization experience fee availableDays availableTime');
    
    if (!doctor || doctor.role !== 'doctor') {
      res.status(404);
      throw new Error('Doctor not found');
    }
    
    res.json(doctor);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode);
    res.json({ message: error.message });
  }
});

module.exports = router;