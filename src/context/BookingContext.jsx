import React, { createContext, useState, useContext } from 'react';

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const [bookingData, setBookingData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [appointments, setAppointments] = useState([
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
  ]);

  const login = (email, userName) => {
    setIsLoggedIn(true);
    setUser({ email, userName });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    resetBookingData();
  };

  const updateBookingData = (field, value) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetBookingData = () => {
    setBookingData({
      service: '',
      date: '',
      time: '',
      name: '',
      email: '',
      phone: '',
      notes: '',
    });
  };

  const addAppointment = (appointment) => {
    const newAppointment = {
      ...appointment,
      id: appointments.length + 1,
      status: 'Confirmed',
    };
    setAppointments(prev => [newAppointment, ...prev]);
  };

  const deleteAppointment = (id) => {
    setAppointments(prev => prev.filter(app => app.id !== id));
  };

  return (
    <BookingContext.Provider
      value={{
        isLoggedIn,
        user,
        login,
        logout,
        bookingData,
        updateBookingData,
        resetBookingData,
        appointments,
        addAppointment,
        deleteAppointment,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
}
