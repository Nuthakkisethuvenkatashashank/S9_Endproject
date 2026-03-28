import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { api } from '../services/api';

export default function ServiceSelector({ onNext, onPrev }) {
  const { bookingData, updateBookingData } = useBooking();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const response = await api.getServices();
        setServices(response.data);
      } catch (err) {
        setError('Failed to load services');
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleSelectService = (serviceId) => {
    const selectedService = services.find(s => s.id === serviceId);
    // Toggle selection - if already selected, deselect; otherwise select
    if (bookingData.service === selectedService.name) {
      updateBookingData('service', '');
    } else {
      updateBookingData('service', selectedService.name);
    }
  };

  const isSelected = (serviceId) => {
    const selectedService = services.find(s => s.id === serviceId);
    return selectedService && selectedService.name === bookingData.service;
  };

  const handleContinue = () => {
    if (bookingData.service) {
      onNext();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Select Service</h2>
      <p className="text-gray-600 mb-8">Choose the service you want to book</p>

      {loading && (
        <div className="flex justify-center items-center h-64">
          <div className="spinner"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {!loading && services.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {services.map(service => (
              <div
                key={service.id}
                onClick={() => handleSelectService(service.id)}
                className={`card cursor-pointer transition-all transform hover:scale-105 ${
                  isSelected(service.id)
                    ? 'ring-2 ring-primary-500 shadow-2xl bg-primary-50'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {service.name}
                    </h3>
                    <p className="text-gray-600 text-sm">{service.duration}</p>
                  </div>
                  <div className="text-2xl font-bold text-primary-500">
                    {isSelected(service.id) ? '✓' : ' '}
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="text-lg font-bold gradient-primary bg-clip-text text-transparent">
                    {service.price}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectService(service.id);
                    }}
                    className={`btn-outline py-2 px-4 text-sm
                      ${isSelected(service.id) ? 'ring-2 ring-primary-500' : ''}`}
                  >
                    {isSelected(service.id) ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between">
            <button onClick={onPrev} className="btn-outline py-3">← Back</button>
            <button
              onClick={handleContinue}
              disabled={!bookingData.service}
              className={`btn-primary py-3 ${!bookingData.service ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Continue →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
