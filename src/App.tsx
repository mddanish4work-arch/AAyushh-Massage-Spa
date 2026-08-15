/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServiceMenu } from './components/ServiceMenu';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { BookingModal } from './components/BookingModal';
import { AIConsultantModal } from './components/AIConsultantModal';
import { LookbookGallery } from './components/LookbookGallery';
import { StylistsShowcase } from './components/StylistsShowcase';
import { SalonExperience } from './components/SalonExperience';
import { ClientTestimonials } from './components/ClientTestimonials';
import { MyBookingsModal } from './components/MyBookingsModal';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { SalonService, BookingDetails } from './types/salon';
import { SALON_SERVICES } from './data/salonData';

export default function App() {
  const [selectedServices, setSelectedServices] = useState<SalonService[]>([]);
  const [activeDetailService, setActiveDetailService] = useState<SalonService | null>(null);
  
  // Modals
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);

  // Currency
  const [currency, setCurrency] = useState<string>('INR');

  // Bookings list in localStorage
  const [bookings, setBookings] = useState<BookingDetails[]>(() => {
    try {
      const saved = localStorage.getItem('elixir_salon_bookings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return [];
  });

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Sync bookings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('elixir_salon_bookings', JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  // Toggle service selection
  const handleToggleService = (service: SalonService) => {
    if (selectedServices.some(s => s.id === service.id)) {
      setSelectedServices(selectedServices.filter(s => s.id !== service.id));
      showToast(`Removed "${service.name}" from your ritual.`);
    } else {
      setSelectedServices([...selectedServices, service]);
      showToast(`Added "${service.name}" to your selected ritual.`);
    }
  };

  // Direct Book single service
  const handleBookDirectService = (service: SalonService) => {
    setSelectedServices([service]);
    setIsBookingOpen(true);
  };

  // Direct Book with specific specialist
  const handleBookWithSpecialist = (specialistId: string) => {
    setIsBookingOpen(true);
  };

  // Save new booking
  const handleSaveBooking = (newBooking: BookingDetails) => {
    setBookings(prev => [newBooking, ...prev]);
    setSelectedServices([]);
    showToast(`Reservation #${newBooking.id} successfully secured!`);
  };

  // Cancel reservation
  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status: 'cancelled' as const } : b))
    );
    showToast(`Reservation #${bookingId} has been cancelled.`);
  };

  // Apply AI recommendations
  const handleApplyAIRecommendations = (services: SalonService[]) => {
    setSelectedServices(services);
    setIsBookingOpen(true);
    showToast(`Applied ${services.length} prescribed treatments to your reservation!`);
  };

  return (
    <div className="min-h-screen bg-[#0C0D10] text-[#F3EFE6] flex flex-col font-sans selection:bg-[#C8A27A] selection:text-black">
      
      {/* Navigation */}
      <Navbar
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenAIStylist={() => setIsAIModalOpen(true)}
        onOpenMyBookings={() => setIsMyBookingsOpen(true)}
        selectedServicesCount={selectedServices.length}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenBooking={() => setIsBookingOpen(true)}
          onOpenAIStylist={() => setIsAIModalOpen(true)}
          onExploreMenu={() => {
            const el = document.getElementById('services');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Flagship Service Menu */}
        <ServiceMenu
          onOpenBooking={() => setIsBookingOpen(true)}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onViewServiceDetail={(s) => setActiveDetailService(s)}
          onBookDirectService={handleBookDirectService}
          currency={currency}
        />

        {/* Transformation Lookbook */}
        <LookbookGallery
          onBookService={handleBookDirectService}
        />

        {/* Master Stylists Showcase */}
        <StylistsShowcase
          onBookWithSpecialist={handleBookWithSpecialist}
        />

        {/* The Luxury Salon Experience & Amenities */}
        <SalonExperience />

        {/* Client Testimonials & VIP Membership */}
        <ClientTestimonials />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenAIStylist={() => setIsAIModalOpen(true)}
      />

      {/* Modals & Trays */}
      
      {/* 1. Service Detail Modal */}
      <ServiceDetailModal
        service={activeDetailService}
        onClose={() => setActiveDetailService(null)}
        onSelectService={handleToggleService}
        onBookDirect={handleBookDirectService}
        isSelected={activeDetailService ? selectedServices.some(s => s.id === activeDetailService.id) : false}
        currency={currency}
      />

      {/* 2. Online Booking Wizard Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialSelectedServices={selectedServices}
        onSaveBooking={handleSaveBooking}
        currency={currency}
      />

      {/* 3. AI Beauty & Hair Consultant */}
      <AIConsultantModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onApplyRecommendations={handleApplyAIRecommendations}
        currency={currency}
      />

      {/* 4. Client Bookings Portal Modal */}
      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onNewBookingClick={() => setIsBookingOpen(true)}
        currency={currency}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
