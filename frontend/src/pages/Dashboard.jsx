import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { FaCalendarCheck, FaClock, FaCheckCircle, FaUserMd, FaStethoscope, FaChartLine } from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  const { user, isPatient, isDoctor, isAdmin } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0 });

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      let endpoint = '';
      
      if (isPatient) {
        endpoint = '/appointments/patient';
      } else if (isDoctor) {
        endpoint = '/appointments/doctor';
      } else if (isAdmin) {
        endpoint = '/appointments/all';
      }

      if (endpoint) {
        const response = await api.get(endpoint);
        setAppointments(response.data);
        
        // Calculate stats
        const total = response.data.length;
        const pending = response.data.filter(a => a.status === 'pending' || a.status === 'confirmed').length;
        const completed = response.data.filter(a => a.status === 'completed').length;
        setStats({ total, pending, completed });
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-10">
        <div className="spinner mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeInUp">
      <div className="glass p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600 mt-1">
              {isPatient && 'Here\'s your health summary'}
              {isDoctor && 'Here\'s your practice overview'}
              {isAdmin && 'Here\'s your system overview'}
            </p>
          </div>
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Appointments</p>
              <p className="stat-number">{stats.total}</p>
            </div>
            <FaCalendarCheck className="text-4xl text-blue-500 opacity-50" />
          </div>
        </div>
        
        <div className="stat-card" style={{ borderLeftColor: '#f59e0b' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Pending/Confirmed</p>
              <p className="stat-number text-yellow-600">{stats.pending}</p>
            </div>
            <FaClock className="text-4xl text-yellow-500 opacity-50" />
          </div>
        </div>
        
        <div className="stat-card" style={{ borderLeftColor: '#10b981' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Completed</p>
              <p className="stat-number text-green-600">{stats.completed}</p>
            </div>
            <FaCheckCircle className="text-4xl text-green-500 opacity-50" />
          </div>
        </div>
      </div>

      {/* Role-specific Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isPatient && (
          <>
            <Link to="/doctors" className="card hover:shadow-xl cursor-pointer border-l-4 border-blue-500">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white mr-4">
                  <FaUserMd className="text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Find a Doctor</h3>
                  <p className="text-gray-500 text-sm">Book a new appointment</p>
                </div>
              </div>
            </Link>
            <Link to="/my-appointments" className="card hover:shadow-xl cursor-pointer border-l-4 border-green-500">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white mr-4">
                  <FaCalendarCheck className="text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">My Appointments</h3>
                  <p className="text-gray-500 text-sm">View and manage</p>
                </div>
              </div>
            </Link>
          </>
        )}
        
        {isDoctor && (
          <Link to="/doctor-appointments" className="card hover:shadow-xl cursor-pointer border-l-4 border-purple-500 col-span-2">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white mr-4">
                <FaStethoscope className="text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">My Appointments</h3>
                <p className="text-gray-500 text-sm">Manage patient appointments</p>
              </div>
            </div>
          </Link>
        )}
        
        {isAdmin && (
          <Link to="/admin-dashboard" className="card hover:shadow-xl cursor-pointer border-l-4 border-red-500 col-span-2">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center text-white mr-4">
                <FaChartLine className="text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Admin Panel</h3>
                <p className="text-gray-500 text-sm">Manage users and appointments</p>
              </div>
            </div>
          </Link>
        )}
      </div>

      {/* Recent Appointments */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FaCalendarCheck className="mr-2 text-blue-500" />
          Recent Appointments
        </h2>
        {appointments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No appointments yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table-custom">
              <thead>
                <tr>
                  <th>{isPatient ? 'Doctor' : 'Patient'}</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.slice(0, 5).map((appointment) => (
                  <tr key={appointment._id} className="hover:bg-blue-50 transition-colors">
                    <td className="font-medium">
                      {isPatient 
                        ? `Dr. ${appointment.doctor?.name || 'N/A'}`
                        : appointment.patient?.name || 'N/A'
                      }
                    </td>
                    <td>{new Date(appointment.date).toLocaleDateString()}</td>
                    <td>{appointment.time}</td>
                    <td>
                      <span className={`badge badge-${appointment.status}`}>
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;