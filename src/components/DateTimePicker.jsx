import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { api } from '../services/api';

export default function DateTimePicker({ onNext, onPrev }) {
  const { bookingData, updateBookingData } = useBooking();
  const [timeSlots, setTimeSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  
  const today = new Date().toISOString().split('T')[0];

  
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 60);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  useEffect(() => {
    if (bookingData.date) {
      fetchTimeSlots();
    }
  }, [bookingData.date]);

  const fetchTimeSlots = async () => {
    try {
      setLoading(true);
      const response = await api.getTimeSlots(bookingData.date);
      setTimeSlots(response.data);
    } catch (err) {
      setError('Failed to load time slots');
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (e) => {
    updateBookingData('date', e.target.value);
    updateBookingData('time', ''); 
  };

  const handleTimeChange = (time) => {
    updateBookingData('time', time);
  };

  const handleContinue = () => {
    if (bookingData.date && bookingData.time) {
      onNext();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Select Date & Time</h2>
      <p className="text-gray-600 mb-8">Choose your preferred appointment date and time</p>

      <div className="grid md:grid-cols-2 gap-8">
        
        <div className="card">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📅 Pick a Date</h3>
          <input
            type="date"
            value={bookingData.date}
            onChange={handleDateChange}
            min={today}
            max={maxDateStr}
            className="input-field"
          />
          {bookingData.date && (
            <div className="mt-4 p-4 bg-secondary-100 rounded-lg">
              <p className="text-secondary-700 font-semibold">
                Selected: {new Date(bookingData.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          )}
        </div>

  
        <div className="card">
          <h3 className="text-xl font-bold text-gray-800 mb-4">⏰ Pick a Time</h3>
          {bookingData.date ? (
            <>
              {loading ? (
                <div className="flex justify-center items-center h-32">
                  <div className="spinner"></div>
                </div>
              ) : error ? (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg">{error}</div>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => handleTimeChange(time)}
                      className={`py-2 px-3 rounded-lg font-semibold transition-all ${
                        bookingData.time === time
                          ? 'bg-primary-500 text-white ring-2 ring-primary-300'
                          : 'bg-gray-100 text-gray-800 hover:bg-primary-100'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
              {bookingData.time && (
                <div className="mt-4 p-4 bg-secondary-100 rounded-lg">
                  <p className="text-secondary-700 font-semibold">
                    Selected: {bookingData.time}
                  </p>
                </div>
              )}
            </>
          ) : (
            <p className="text-gray-500 text-center py-8">Please select a date first</p>
          )}
        </div>
      </div>

     
      <div className="mt-8 flex justify-between">
        <button onClick={onPrev} className="btn-outline py-3">
          ← Previous
        </button>
        <button
          onClick={handleContinue}
          disabled={!bookingData.date || !bookingData.time}
          className={`btn-primary py-3 ${!bookingData.date || !bookingData.time ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
