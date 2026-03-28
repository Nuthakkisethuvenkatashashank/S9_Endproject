import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

export default function Confirmation() {
  const navigate = useNavigate();
  const { bookingData, addAppointment, resetBookingData } = useBooking();
  const [isConfirming, setIsConfirming] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  const handleConfirm = async () => {
    setIsConfirming(true);
    // Simulate API call
    setTimeout(() => {
      const newBooking = {
        service: bookingData.service,
        date: bookingData.date,
        time: bookingData.time,
        name: bookingData.name,
        email: bookingData.email,
        phone: bookingData.phone,
        notes: bookingData.notes,
      };
      addAppointment(newBooking);
      setBookingId(Math.floor(Math.random() * 100000));
      setIsConfirming(false);
    }, 1500);
  };

  const handleEnterNew = () => {
    resetBookingData();
    navigate('/book');
  };

  const handleGoHome = () => {
    resetBookingData();
    navigate('/');
  };

  if (bookingId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full">
          {/* Success Card */}
          <div className="card text-center animate-slide-in">
            {/* Success Icon */}
            <div className="text-7xl mb-8 animate-bounce">✅</div>

            {/* Message */}
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Appointment Confirmed!
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Your booking has been confirmed successfully
            </p>

            {/* Booking ID */}
            <div className="bg-gradient-to-r from-secondary-100 to-green-100 rounded-lg p-6 mb-8">
              <p className="text-sm text-gray-700 mb-2">Booking Reference</p>
              <p className="text-3xl font-bold text-secondary-600">#{bookingId}</p>
            </div>

            {/* Booking Details */}
            <div className="text-left mb-8 bg-gray-50 rounded-lg p-6 space-y-4">
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="text-gray-600">Service</span>
                <span className="font-semibold text-gray-800">{bookingData.service}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="text-gray-600">Date</span>
                <span className="font-semibold text-gray-800">
                  {new Date(bookingData.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="text-gray-600">Time</span>
                <span className="font-semibold text-gray-800">{bookingData.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Patient Name</span>
                <span className="font-semibold text-gray-800">{bookingData.name}</span>
              </div>
            </div>

            {/* Confirmation Message */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 text-left">
              <p className="text-blue-700">
                📧 A confirmation email has been sent to <span className="font-bold">{bookingData.email}</span>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => navigate('/appointments')}
                className="btn-primary w-full py-3"
              >
                View All Appointments
              </button>
              <button
                onClick={handleEnterNew}
                className="btn-outline w-full py-3"
              >
                Book Another Appointment
              </button>
              <button
                onClick={handleGoHome}
                className="w-full py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-semibold transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Review Your Booking
        </h1>

        {/* Booking Summary */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Booking Details</h2>

          <div className="space-y-6">
            {/* Service */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-600 font-semibold mb-1">SERVICE</p>
              <p className="text-2xl font-bold text-gray-800">{bookingData.service}</p>
            </div>

            {/* Date & Time */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-600 font-semibold mb-1">DATE</p>
                <p className="text-xl font-bold text-gray-800">
                  {new Date(bookingData.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-600 font-semibold mb-1">TIME</p>
                <p className="text-xl font-bold text-gray-800">{bookingData.time}</p>
              </div>
            </div>

            {/* Patient Details */}
            <div className="border-t pt-6">
              <h3 className="font-bold text-gray-800 mb-4">Patient Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name</span>
                  <span className="font-semibold text-gray-800">{bookingData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email</span>
                  <span className="font-semibold text-gray-800">{bookingData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone</span>
                  <span className="font-semibold text-gray-800">{bookingData.phone}</span>
                </div>
                {bookingData.notes && (
                  <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-yellow-600 font-semibold mb-1">NOTES</p>
                    <p className="text-gray-700">{bookingData.notes}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <p className="text-blue-700 flex items-start">
            <span className="mr-3">ℹ️</span>
            <span>Please review your booking details carefully. You can edit your appointment after confirmation.</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => window.history.back()}
            className="btn-outline py-3 flex-1"
          >
            ← Edit Details
          </button>
          <button
            onClick={handleConfirm}
            disabled={isConfirming}
            className={`btn-primary py-3 flex-1 ${isConfirming ? 'opacity-50' : ''}`}
          >
            {isConfirming ? (
              <span className="flex items-center justify-center">
                <span className="spinner mr-2"></span>
                Confirming...
              </span>
            ) : (
              'Confirm Booking →'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
