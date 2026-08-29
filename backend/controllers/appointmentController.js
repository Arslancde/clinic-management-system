const Appointment = require('../models/Appointment');
const User = require('../models/User');

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Private (Patient)
const createAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, symptoms } = req.body;

    // Check if doctor exists and is a doctor
    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== 'doctor') {
      res.status(404);
      throw new Error('Doctor not found');
    }

    // Check if appointment slot is available (you can add more logic here)
    const existingAppointment = await Appointment.findOne({
      doctor: doctorId,
      date: new Date(date),
      time,
      status: { $in: ['pending', 'confirmed'] },
    });

    if (existingAppointment) {
      res.status(400);
      throw new Error('Appointment slot already booked');
    }

    // Create appointment
    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date: new Date(date),
      time,
      symptoms,
    });

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email specialization fee');

    res.status(201).json(populatedAppointment);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode);
    res.json({ message: error.message });
  }
};

// @desc    Get all appointments for a patient
// @route   GET /api/appointments/patient
// @access  Private (Patient)
const getPatientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate('doctor', 'name email specialization phone fee')
      .sort({ date: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500);
    res.json({ message: error.message });
  }
};

// @desc    Get all appointments for a doctor
// @route   GET /api/appointments/doctor
// @access  Private (Doctor)
const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.user._id })
      .populate('patient', 'name email phone')
      .sort({ date: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500);
    res.json({ message: error.message });
  }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Private (Doctor/Patient)
const updateAppointment = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      res.status(404);
      throw new Error('Appointment not found');
    }

    // Check if user is authorized
    if (
      req.user.role === 'patient' &&
      appointment.patient.toString() !== req.user._id.toString()
    ) {
      res.status(403);
      throw new Error('Not authorized to update this appointment');
    }

    if (
      req.user.role === 'doctor' &&
      appointment.doctor.toString() !== req.user._id.toString()
    ) {
      res.status(403);
      throw new Error('Not authorized to update this appointment');
    }

    // Update only allowed fields
    if (status) appointment.status = status;
    if (notes) appointment.notes = notes;

    const updatedAppointment = await appointment.save();
    res.json(updatedAppointment);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode);
    res.json({ message: error.message });
  }
};

// @desc    Get all appointments (Admin)
// @route   GET /api/appointments/all
// @access  Private (Admin)
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email specialization')
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500);
    res.json({ message: error.message });
  }
};

// @desc    Add prescription to appointment
// @route   PUT /api/appointments/:id/prescription
// @access  Private (Doctor)
const addPrescription = async (req, res) => {
  try {
    const { diagnosis, medicines, notes } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      res.status(404);
      throw new Error('Appointment not found');
    }

    // Check if doctor is authorized
    if (appointment.doctor.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to add prescription');
    }

    appointment.prescription = {
      diagnosis,
      medicines,
      notes,
      prescribedAt: new Date(),
    };

    appointment.status = 'completed';

    const updatedAppointment = await appointment.save();
    res.json(updatedAppointment);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode);
    res.json({ message: error.message });
  }
};

module.exports = {
  createAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  updateAppointment,
  getAllAppointments,
  addPrescription,
};