import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';

export default function AppointmentCard({ appointment }) {
  const { deleteAppointment } = useBooking();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      setIsDeleting(true);
      setTimeout(() => {
        deleteAppointment(appointment.id);
        setIsDeleting(false);
      }, 500);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className={`card transition-all duration-300 transform hover:-translate-y-2 ${isDeleting ? 'opacity-50' : ''}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {appointment.service}
          </h3>
          <p className="text-sm text-gray-600">Appointment #{appointment.id}</p>
        </div>
        <div className="badge badge-success">
          {appointment.status}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 py-4 border-y border-gray-200 mb-4">
        
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-wide mb-1">Date & Time</p>
          <div className="flex items-center space-x-2">
            <span className="text-2xl">📅</span>
            <div>
              <p className="font-semibold text-gray-800">{formatDate(appointment.date)}</p>
              <p className="text-sm text-gray-600">⏰ {appointment.time}</p>
            </div>
          </div>
        </div>

        
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-wide mb-1">Contact</p>
          <div className="space-y-1">
            <p className="text-sm text-gray-800">
              <span className="font-semibold">👤</span> {appointment.name}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">📧</span> {appointment.email}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">📱</span> {appointment.phone}
            </p>
          </div>
        </div>
      </div>

    
      {appointment.notes && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-xs text-blue-600 uppercase font-semibold mb-1">Notes</p>
          <p className="text-sm text-gray-700">{appointment.notes}</p>
        </div>
      )}

     
      <div className="flex justify-end space-x-3">
        <button className="btn-outline py-2 px-4 text-sm">
          ✏️ Edit
        </button>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all text-sm disabled:opacity-50"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}
