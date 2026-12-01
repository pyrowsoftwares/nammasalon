import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import TreatmentsPage from './pages/TreatmentsPage';
import BridalPage from './pages/BridalPage';
import OffersPage from './pages/OffersPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitialData, setBookingInitialData] = useState(null);

  const handleOpenBooking = (data = null) => {
    setBookingInitialData(data);
    setBookingOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#0A0A0A] text-[#FAF3E0] flex flex-col">
        <Navbar onOpenBooking={() => handleOpenBooking()} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
            <Route
              path="/services"
              element={
                <ServicesPage
                  key="services-all"
                  initialGender="All"
                  onBookMultiple={(services) => handleOpenBooking({ services })}
                />
              }
            />
            <Route
              path="/services/women"
              element={
                <ServicesPage
                  key="services-women"
                  initialGender="Women"
                  onBookMultiple={(services) => handleOpenBooking({ services })}
                />
              }
            />
            <Route
              path="/services/men"
              element={
                <ServicesPage
                  key="services-men"
                  initialGender="Men"
                  onBookMultiple={(services) => handleOpenBooking({ services })}
                />
              }
            />
            <Route
              path="/treatments"
              element={<TreatmentsPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/bridal"
              element={<BridalPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/offers"
              element={<OffersPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/about"
              element={<AboutPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/contact"
              element={<ContactPage onOpenBooking={handleOpenBooking} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialData={bookingInitialData}
        />
      </div>
    </BrowserRouter>
  );
}
