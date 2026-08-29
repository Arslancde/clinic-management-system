import React, { useEffect, useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('appointments');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, appointmentsRes] = await Promise.all([
        api.get('/auth/profile'), // This only gets current user, we need all users
        api.get('/appointments/all')
      ]);
      
      // Since we don't have a /users endpoint, let's fetch all users from appointments
      // In a real app, you'd have a separate endpoint for users
      setAppointments(appointmentsRes.data);
      
      // Extract unique users from appointments
      const usersMap = new Map();
      appointmentsRes.data.forEach(app => {
        if (app.patient && !usersMap.has(app.patient._id)) {
          usersMap.set(app.patient._id, { ...app.patient, role: 'patient' });
        }
        if (app.doctor && !usersMap.has(app.doctor._id)) {
          usersMap.set(app.doctor._id, { ...app.doctor, role: 'doctor' });
        }
      });
      setUsers(Array.from(usersMap.values()));
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalAppointments: appointments.length,
    pendingAppointments: appointments.filter(a => a.status === 'pending').length,
    confirmedAppointments: appointments.filter(a => a.status === 'confirmed').length,
    completedAppointments: appointments.filter(a => a.status === 'completed').length,
    totalUsers: users.length,
  };

  if (loading) {
    return <div className="text-center py-10">Loading admin dashboard...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Total Users</h3>
          <p className="text-2xl font-bold">{stats.totalUsers}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Total Appointments</h3>
          <p className="text-2xl font-bold">{stats.totalAppointments}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Pending</h3>
          <p className="text-2xl font-bold text-yellow-600">{stats.pendingAppointments}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Confirmed</h3>
          <p className="text-2xl font-bold text-blue-600">{stats.confirmedAppointments}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm">Completed</h3>
          <p className="text-2xl font-bold text-green-600">{stats.completedAppointments}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b">
          <div className="flex">
            <button
              onClick={() => setActiveTab('appointments')}
              className={`px-4 py-2 font-medium ${
                activeTab === 'appointments'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Appointments
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 font-medium ${
                activeTab === 'users'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Users
            </button>
          </div>
        </div>

        <div className="p-4">
          {activeTab === 'appointments' ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Patient</th>
                    <th className="text-left py-2">Doctor</th>
                    <th className="text-left py-2">Date</th>
                    <th className="text-left py-2">Time</th>
                    <th className="text-left py-2">Status</th>
                    <th className="text-left py-2">Symptoms</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((app) => (
                    <tr key={app._id} className="border-b">
                      <td className="py-2">{app.patient?.name || 'N/A'}</td>
                      <td className="py-2">Dr. {app.doctor?.name || 'N/A'}</td>
                      <td className="py-2">{new Date(app.date).toLocaleDateString()}</td>
                      <td className="py-2">{app.time}</td>
                      <td className="py-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          app.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                          app.status === 'confirmed' ? 'bg-blue-200 text-blue-800' :
                          app.status === 'completed' ? 'bg-green-200 text-green-800' :
                          'bg-red-200 text-red-800'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="py-2 text-sm">{app.symptoms}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Name</th>
                    <th className="text-left py-2">Email</th>
                    <th className="text-left py-2">Role</th>
                    <th className="text-left py-2">Phone</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id} className="border-b">
                      <td className="py-2">{user.name}</td>
                      <td className="py-2">{user.email}</td>
                      <td className="py-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          user.role === 'admin' ? 'bg-red-200 text-red-800' :
                          user.role === 'doctor' ? 'bg-blue-200 text-blue-800' :
                          'bg-green-200 text-green-800'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-2">{user.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;