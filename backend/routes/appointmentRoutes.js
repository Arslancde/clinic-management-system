const express = require('express');
const router = express.Router();
const {
  createAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  updateAppointment,
  getAllAppointments,
  addPrescription,
} = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All routes are protected
router.use(protect);

router.route('/')
  .post(authorize('patient'), createAppointment);

router.get('/patient', authorize('patient'), getPatientAppointments);
router.get('/doctor', authorize('doctor'), getDoctorAppointments);
router.get('/all', authorize('admin'), getAllAppointments);

router.route('/:id')
  .put(updateAppointment);

router.put('/:id/prescription', authorize('doctor'), addPrescription);

module.exports = router;