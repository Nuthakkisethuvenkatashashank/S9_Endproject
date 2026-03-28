import axios from 'axios';

// Mock API base URL - simulating a REST API
const API_BASE_URL = 'https://api.example.com/api';

// Mock data for available services
export const services = [
  { id: 1, name: 'Doctor Consultation', duration: '30 min', price: '₹350' },
  { id: 2, name: 'Salon Services', duration: '1 hour', price: '₹200' },
  { id: 3, name: 'Dental Checkup', duration: '45 min', price: '₹350' },
  { id: 4, name: 'Hair Styling', duration: '1.5 hours', price: '₹150' },
  { id: 5, name: 'Massage Therapy', duration: '1 hour', price: '₹200' },
];

// Mock available time slots
export const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30'
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// API Functions
export const api = {
  // Get all services
  getServices: async () => {
    await delay(500);
    return { data: services };
  },

  // Get available time slots
  getTimeSlots: async (date) => {
    await delay(300);
    return { data: timeSlots };
  },

  // Book appointment
  bookAppointment: async (appointmentData) => {
    await delay(1000);
    return {
      data: {
        id: Math.floor(Math.random() * 10000),
        ...appointmentData,
        status: 'Confirmed',
        bookingDate: new Date().toISOString(),
      }
    };
  },

  // Get all appointments
  getAppointments: async () => {
    await delay(600);
    return {
      data: [
        {
          id: 1,
          service: 'Doctor Consultation',
          date: '2024-03-10',
          time: '10:00',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '9876543210',
          status: 'Confirmed',
        },
        {
          id: 2,
          service: 'Salon Services',
          date: '2024-03-12',
          time: '14:30',
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '9876543211',
          status: 'Confirmed',
        },
      ]
    };
  },

  // Cancel appointment
  cancelAppointment: async (appointmentId) => {
    await delay(500);
    return { data: { success: true, id: appointmentId } };
  },

  // Validate email
  validateEmail: async (email) => {
    await delay(300);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return { data: { isValid: emailRegex.test(email) } };
  },

  // Validate phone
  validatePhone: async (phone) => {
    await delay(300);
    const phoneRegex = /^[0-9]{10}$/;
    return { data: { isValid: phoneRegex.test(phone) } };
  },
};

export default api;
