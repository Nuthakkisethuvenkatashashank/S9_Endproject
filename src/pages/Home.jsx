import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    { icon: '📅', title: 'Easy Scheduling', desc: 'Pick date and time that suits you' },
    { icon: '✅', title: 'Instant Confirmation', desc: 'Get instant booking confirmation' },
    { icon: '🔔', title: 'Reminders', desc: 'Receive appointment reminders' },
    { icon: '💳', title: 'Secure Payment', desc: 'Safe and secure transactions' },
  ];

  const services = [
    { id: 1, name: 'Doctor Consultation', icon: '⚕️', gradient: 'linear-gradient(135deg, #60a5fa, #2563eb)' },
    { id: 2, name: 'Salon Services', icon: '💇', gradient: 'linear-gradient(135deg, #f472b6, #ec4899)' },
    { id: 3, name: 'Dental Checkup', icon: '🦷', gradient: 'linear-gradient(135deg, #2dd4bf, #0d9488)' },
    { id: 4, name: 'Hair Styling', icon: '✂️', gradient: 'linear-gradient(135deg, #a78bfa, #7c3aed)' },
    { id: 5, name: 'Massage Therapy', icon: '💆', gradient: 'linear-gradient(135deg, #fb923c, #f97316)' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-primary py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-slide-in">
            Book Your Appointment Today
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Simple, fast, and secure appointment booking for all your healthcare and beauty needs
          </p>
          <button
            onClick={() => navigate('/book')}
            className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
          >
            Start Booking Now →
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="card text-center hover:scale-105 transition-transform">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
            Our Services
          </h2>
          <p className="text-center text-gray-600 text-lg mb-12">
            Wide range of professional services for your needs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(service => (
              <div
                key={service.id}
                style={{ background: service.gradient }}
                className="rounded-2xl p-8 text-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all cursor-pointer group"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold">{service.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="gradient-primary py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-5xl font-bold mb-2">500+</h3>
              <p className="text-xl">Happy Customers</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold mb-2">10,000+</h3>
              <p className="text-xl">Appointments Booked</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold mb-2">98%</h3>
              <p className="text-xl">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Ready to Book an Appointment?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            It only takes 3 minutes to complete your booking
          </p>
          <button
            onClick={() => navigate('/book')}
            className="btn-primary px-10 py-4 text-lg"
          >
            Book Now →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Appointment Booking</h3>
              <p className="text-gray-400">Making appointment booking simple and accessible for everyone</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Home</a></li>
                <li><a href="#" className="hover:text-white transition">Services</a></li>
                <li><a href="#" className="hover:text-white transition">About</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <p className="text-gray-400">📧 info@appointmentbooking.com</p>
              <p className="text-gray-400">📱 1-800-BOOK-NOW</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Appointment Booking System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
