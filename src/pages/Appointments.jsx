import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import AppointmentCard from '../components/AppointmentCard';
import { api } from '../services/api';

export default function Appointments() {
  const navigate = useNavigate();
  const { appointments } = useBooking();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await api.getAppointments();
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true;
    return apt.status.toLowerCase() === filter.toLowerCase();
  });

  const sortedAppointments = [...filteredAppointments].sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date) - new Date(a.date);
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">My Appointments</h1>
            <p className="text-gray-600">Manage all your scheduled appointments</p>
          </div>
          <button
            onClick={() => navigate('/book')}
            className="btn-primary mt-4 sm:mt-0 py-3"
          >
            + Book New Appointment
          </button>
        </div>

        {/* Stats Card */}
        {appointments.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Total Appointments</p>
              <p className="text-3xl font-bold text-primary-600">{appointments.length}</p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Confirmed</p>
              <p className="text-3xl font-bold text-secondary-600">
                {appointments.filter(a => a.status === 'Confirmed').length}
              </p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Upcoming</p>
              <p className="text-3xl font-bold text-blue-600">
                {appointments.filter(a => new Date(a.date) >= new Date().setHours(0, 0, 0, 0)).length}
              </p>
            </div>
          </div>
        )}

        {/* Filters and Sorting */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Filter by Status
              </label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="input-field py-2"
              >
                <option value="all">All Appointments</option>
                <option value="confirmed">Confirmed Only</option>
                <option value="pending">Pending Only</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Sort by
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field py-2"
              >
                <option value="date">Date (Newest First)</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <div className="spinner mx-auto mb-4"></div>
              <p className="text-gray-600">Loading appointments...</p>
            </div>
          </div>
        )}

        {/* Appointments List */}
        {!loading && sortedAppointments.length > 0 ? (
          <div className="space-y-6">
            {sortedAppointments.map(appointment => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        ) : !loading ? (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Appointments Yet</h3>
            <p className="text-gray-600 mb-6">You haven't booked any appointments yet</p>
            <button
              onClick={() => navigate('/book')}
              className="btn-primary"
            >
              Book Your First Appointment
            </button>
          </div>
        ) : null}

        {/* Legend */}
        {sortedAppointments.length > 0 && (
          <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-bold text-gray-800 mb-4">Legend</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <span className="badge badge-success">Confirmed</span>
                <span className="text-gray-600">Your appointment is confirmed</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="badge badge-primary">Pending</span>
                <span className="text-gray-600">Awaiting confirmation</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
