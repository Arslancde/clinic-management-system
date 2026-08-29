import React, { useEffect, useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import './PatientAppointments.css';

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await api.get('/appointments/patient');
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const cancelAppointment = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    
    try {
      await api.put(`/appointments/${id}`, { status: 'cancelled' });
      toast.success('Appointment cancelled');
      fetchAppointments();
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      toast.error('Failed to cancel appointment');
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-200 text-yellow-800',
      confirmed: 'bg-blue-200 text-blue-800',
      completed: 'bg-green-200 text-green-800',
      cancelled: 'bg-red-200 text-red-800',
    };
    return colors[status] || 'bg-gray-200 text-gray-800';
  };

  if (loading) {
    return <div className="text-center py-10">Loading appointments...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Appointments</h1>
      
      {appointments.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <p className="text-gray-500">You don't have any appointments yet.</p>
          <a href="/doctors" className="mt-4 inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
            Find a Doctor
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div key={appointment._id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex flex-wrap justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold">
                    Dr. {appointment.doctor?.name}
                  </h3>
                  <p className="text-gray-600">{appointment.doctor?.specialization}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    <span className="font-medium">Symptoms:</span> {appointment.symptoms}
                  </p>
                  {appointment.prescription && (
                    <div className="mt-2 p-3 bg-gray-50 rounded">
                      <p className="font-medium">Prescription:</p>
                      <p className="text-sm">{appointment.prescription.diagnosis}</p>
                      <div className="text-sm">
                        <p className="font-medium mt-1">Medicines:</p>
                        <ul className="list-disc pl-5">
                          {appointment.prescription.medicines?.map((med, idx) => (
                            <li key={idx}>{med.name} - {med.dosage} ({med.duration})</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="text-right">
                  <span className={`px-3 py-1 rounded text-sm ${getStatusBadge(appointment.status)}`}>
                    {appointment.status}
                  </span>
                  {appointment.status !== 'cancelled' && appointment.status !== 'completed' && (
                    <button
                      onClick={() => cancelAppointment(appointment._id)}
                      className="mt-2 ml-2 text-red-500 hover:text-red-700 text-sm"
                    >
                      Cancel
                    </button>
                  )}
                  <p className="text-sm text-gray-500 mt-2">
                    Fee: PKR {appointment.doctor?.fee}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientAppointments;