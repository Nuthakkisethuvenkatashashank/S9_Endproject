import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

export default function Navbar() {
  const { user, logout } = useBooking();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 gradient-primary shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand/Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-primary-600 font-bold text-lg">AB</span>
            </div>
            <span className="text-xl font-bold hidden sm:inline">Appointment Booking</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-white/80 transition-colors font-medium">
              Home
            </Link>
            <Link to="/book" className="hover:text-white/80 transition-colors font-medium">
              Book Now
            </Link>
            <Link to="/appointments" className="hover:text-white/80 transition-colors font-medium">
              My Appointments
            </Link>
          </div>

          {/* Right Section - User Info + Logout */}
          <div className="flex items-center space-x-4">
            {/* User Info */}
            {user && (
              <div className="hidden sm:flex items-center space-x-3 pl-4 border-l border-white/30">
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">{user.userName}</p>
                  <p className="text-xs text-white/70">{user.email}</p>
                </div>
                <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center font-bold text-white">
                  {user.userName.charAt(0).toUpperCase()}
                </div>
              </div>
            )}

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-white/20 hover:bg-red-500/80 text-white font-semibold rounded-lg transition-all duration-200 active:scale-95"
              title="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
