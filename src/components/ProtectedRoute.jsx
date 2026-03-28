import React from 'react';
import { Navigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useBooking();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
