import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext';

export default function UserForm({ onNext, onPrev }) {
  const { bookingData, updateBookingData } = useBooking();
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!bookingData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (bookingData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!bookingData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(bookingData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!bookingData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(bookingData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    updateBookingData(field, value);
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleContinue = () => {
    if (validateForm()) {
      onNext();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Details</h2>
      <p className="text-gray-600 mb-8">Please provide your information</p>

      <div className="card mb-8">
        <div className="space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={bookingData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`input-field ${errors.name ? 'border-red-500' : ''}`}
            />
            {errors.name && (
              <p className="text-red-600 text-sm mt-2 flex items-center">
                ⚠️ {errors.name}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              placeholder="example@email.com"
              value={bookingData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={`input-field ${errors.email ? 'border-red-500' : ''}`}
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-2 flex items-center">
                ⚠️ {errors.email}
              </p>
            )}
          </div>

          {/* Phone Field */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="9876543210"
              value={bookingData.phone}
              onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, ''))}
              maxLength="10"
              className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
            />
            {errors.phone && (
              <p className="text-red-600 text-sm mt-2 flex items-center">
                ⚠️ {errors.phone}
              </p>
            )}
          </div>

          {/* Notes Field */}
          <div>
            <label htmlFor="notes" className="block text-sm font-semibold text-gray-700 mb-2">
              Additional Notes
            </label>
            <textarea
              id="notes"
              placeholder="Add any special requirements or notes (optional)"
              value={bookingData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows="4"
              className="input-field resize-none"
            />
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="card bg-gradient-to-r from-primary-50 to-secondary-50 mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">📋 Booking Summary</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Service</p>
            <p className="font-semibold text-gray-800">{bookingData.service}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Date & Time</p>
            <p className="font-semibold text-gray-800">
              {new Date(bookingData.date).toLocaleDateString()} at {bookingData.time}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button onClick={onPrev} className="btn-outline py-3">
          ← Previous
        </button>
        <button
          onClick={handleContinue}
          className="btn-primary py-3"
        >
          Review Booking →
        </button>
      </div>
    </div>
  );
}
