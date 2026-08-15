import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  Phone, 
  Menu, 
  X, 
  BookmarkCheck, 
  ShoppingBag,
  ChevronDown
} from 'lucide-react';
import { CURRENCY_SYMBOLS } from '../utils/formatters';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenAIStylist: () => void;
  onOpenMyBookings: () => void;
  selectedServicesCount: number;
  currency: string;
  onCurrencyChange: (curr: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenAIStylist,
  onOpenMyBookings,
  selectedServicesCount,
  currency,
  onCurrencyChange,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Privilege Bar */}
      <div className="bg-[#08080A] border-b border-[#23242A] text-[#C8A27A] text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2 tracking-widest uppercase font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C8A27A] animate-pulse"></span>
            <span>Government Polytechnic Campus • Araria Sangram, Jhanjharpur</span>
          </div>
          <div className="flex items-center gap-6 text-[#A0A0AA]">
            <a href="tel:06273291201" className="flex items-center gap-1.5 hover:text-[#E6CA85] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#C8A27A]" />
              <span className="tracking-wider">06273-291201</span>
            </a>
            <div className="hidden md:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C8A27A]" />
              <span>Mon – Sat: 9:00 AM – 8:30 PM</span>
            </div>
            
            {/* Currency Selector */}
            <div className="relative">
              <button 
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1 text-xs text-[#E6CA85] bg-[#16171C] px-2 py-0.5 rounded border border-[#34353E] hover:border-[#C8A27A] transition-colors"
              >
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-28 bg-[#14151A] border border-[#2D2E37] rounded shadow-2xl py-1 z-50">
                  {Object.keys(CURRENCY_SYMBOLS).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => {
                        onCurrencyChange(curr);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs hover:bg-[#20222B] transition-colors ${
                        currency === curr ? 'text-[#E6CA85] font-semibold' : 'text-[#A0A0AA]'
                      }`}
                    >
                      {CURRENCY_SYMBOLS[curr].label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Floating Glass Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0B0C0E]/90 backdrop-blur-md border-b border-[#25262F] shadow-2xl py-3.5' 
            : 'bg-[#0B0C0E]/60 backdrop-blur-sm border-b border-[#1E2028] py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[#C8A27A]/40 flex items-center justify-center bg-gradient-to-br from-[#1C1A17] to-[#0D0E12] group-hover:border-[#C8A27A] transition-all shadow-lg">
              <span className="font-serif text-sm font-bold text-gold-gradient tracking-wider">GP</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif tracking-[0.2em] text-lg sm:text-xl font-bold text-[#F7F4EE] group-hover:text-[#E6CA85] transition-colors uppercase">
                G.P.MADHUBANI
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#A0A0AA] -mt-1 font-medium">
                Deluxe Salon & Spa • Bihar
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm tracking-widest uppercase font-medium text-[#C8C7D0]">
            <a href="#services" className="hover:text-[#E6CA85] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C8A27A] hover:after:w-full after:transition-all">
              Service Menu
            </a>
            <a href="#lookbook" className="hover:text-[#E6CA85] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C8A27A] hover:after:w-full after:transition-all">
              Lookbook
            </a>
            <a href="#stylists" className="hover:text-[#E6CA85] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C8A27A] hover:after:w-full after:transition-all">
              Master Artists
            </a>
            <a href="#experience" className="hover:text-[#E6CA85] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C8A27A] hover:after:w-full after:transition-all">
              The Experience
            </a>
            <a href="#testimonials" className="hover:text-[#E6CA85] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C8A27A] hover:after:w-full after:transition-all">
              Reviews
            </a>
            <a href="#location" className="hover:text-[#E6CA85] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C8A27A] hover:after:w-full after:transition-all">
              Concierge
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            {/* AI Consultation Trigger */}
            <button
              onClick={onOpenAIStylist}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium tracking-wider uppercase border border-[#C8A27A]/40 bg-[#16171E]/80 text-[#E6CA85] hover:bg-[#C8A27A]/10 hover:border-[#C8A27A] transition-all shadow-sm group"
              title="Ayush AI Beauty & Hair Consultation"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E6CA85] group-hover:rotate-12 transition-transform" />
              <span>Ayush</span>
            </button>

            {/* My Bookings Trigger */}
            <button
              onClick={onOpenMyBookings}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#C8C7D0] hover:text-[#E6CA85] bg-[#16171E] hover:bg-[#20212B] rounded-full border border-[#2B2D38] transition-all"
              title="View your appointments"
            >
              <BookmarkCheck className="w-4 h-4 text-[#C8A27A]" />
              <span className="hidden md:inline">Reservations</span>
            </button>

            {/* Primary Book Appointment Button */}
            <button
              onClick={onOpenBooking}
              className="relative flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-gold-gradient text-[#121316] hover:opacity-95 hover:shadow-[0_0_25px_rgba(200,162,90,0.4)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve Now</span>
              {selectedServicesCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-[#121316] text-[#E6CA85] rounded-full border border-[#E6CA85]">
                  {selectedServicesCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#C8C7D0] hover:text-white rounded-md focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#25262F] bg-[#0E0F13] px-6 py-6 space-y-4">
            <div className="flex flex-col space-y-3 text-sm font-medium tracking-widest uppercase text-[#C8C7D0]">
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 hover:text-[#E6CA85] border-b border-[#1E2028]"
              >
                Service Menu
              </a>
              <a 
                href="#lookbook" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 hover:text-[#E6CA85] border-b border-[#1E2028]"
              >
                Lookbook & Gallery
              </a>
              <a 
                href="#stylists" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 hover:text-[#E6CA85] border-b border-[#1E2028]"
              >
                Master Stylists
              </a>
              <a 
                href="#experience" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 hover:text-[#E6CA85] border-b border-[#1E2028]"
              >
                Salon Experience & Amenities
              </a>
              <a 
                href="#testimonials" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 hover:text-[#E6CA85] border-b border-[#1E2028]"
              >
                Client Reviews
              </a>
              <a 
                href="#location" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 hover:text-[#E6CA85] border-b border-[#1E2028]"
              >
                Hours & Concierge
              </a>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAIStylist();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#C8A27A]/50 bg-[#171821] text-[#E6CA85] text-xs font-semibold tracking-widest uppercase"
              >
                <Sparkles className="w-4 h-4 text-[#E6CA85]" />
                Ayush AI Consultation
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gold-gradient text-[#121316] text-xs font-bold tracking-widest uppercase shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                Book Online Reservation
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
