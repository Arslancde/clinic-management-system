import React, { useEffect, useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import './DoctorsList.css';

const DoctorsList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentData, setAppointmentData] = useState({
    date: '',
    time: '',
    symptoms: '',
  });
  const { user } = useAuth();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await api.get('/doctors');
      setDoctors(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
      toast.error('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    
    if (!appointmentData.date || !appointmentData.time || !appointmentData.symptoms) {
      toast.error('Please fill all fields');
      return;
    }

    try {
      await api.post('/appointments', {
        doctorId: selectedDoctor._id,
        date: appointmentData.date,
        time: appointmentData.time,
        symptoms: appointmentData.symptoms,
      });
      
      toast.success('Appointment booked successfully!');
      setSelectedDoctor(null);
      setAppointmentData({ date: '', time: '', symptoms: '' });
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error(error.response?.data?.message || 'Failed to book appointment');
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading doctors...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Find a Doctor</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doctor) => (
          <div key={doctor._id} className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold">Dr. {doctor.name}</h3>
            <p className="text-gray-600">{doctor.specialization}</p>
            <p className="text-sm text-gray-500">{doctor.experience} years experience</p>
            <p className="text-sm text-gray-500">Fee: PKR {doctor.fee}</p>
            <p className="text-sm text-gray-500">
              Available: {doctor.availableDays?.join(', ')}
            </p>
            <button
              onClick={() => setSelectedDoctor(doctor)}
              className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">
              Book Appointment with Dr. {selectedDoctor.name}
            </h2>
            
            <form onSubmit={handleBookAppointment}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  value={appointmentData.date}
                  onChange={(e) => setAppointmentData(prev => ({
                    ...prev,
                    date: e.target.value
                  }))}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Time *
                </label>
                <input
                  type="time"
                  value={appointmentData.time}
                  onChange={(e) => setAppointmentData(prev => ({
                    ...prev,
                    time: e.target.value
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Symptoms / Reason for Visit *
                </label>
                <textarea
                  value={appointmentData.symptoms}
                  onChange={(e) => setAppointmentData(prev => ({
                    ...prev,
                    symptoms: e.target.value
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  required
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                >
                  Book Appointment
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(null)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorsList;