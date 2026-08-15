import React, { useState, useMemo, useEffect } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Sparkles, 
  Wine, 
  Eye, 
  Gift, 
  Download, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Share2, 
  Plus, 
  Trash2,
  ExternalLink,
  CheckCircle2,
  HeartHandshake
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SalonService, Specialist, VipAddon, BookingDetails } from '../types/salon';
import { SALON_SERVICES, SALON_SPECIALISTS, VIP_ADDONS, SALON_INFO } from '../data/salonData';
import { formatPrice, formatMinutesToDuration, generateBookingId, downloadIcsFile, getGoogleCalendarUrl } from '../utils/formatters';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSelectedServices: SalonService[];
  onSaveBooking: (booking: BookingDetails) => void;
  currency: string;
}

const BEVERAGE_CHOICES = [
  'Moët & Chandon Brut Impérial Champagne (Complimentary)',
  'Nespresso Grand Cru Ristretto / Cappuccino',
  'Organic Jasmine & White Peony Artisan Tea',
  'San Pellegrino Sparkling Water with Meyer Lemon',
  'Iced Botanical Hibiscus Infusion',
  'No Beverage Required'
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialSelectedServices,
  onSaveBooking,
  currency,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedServices, setSelectedServices] = useState<SalonService[]>([]);
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string>('spec-any');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [selectedAddons, setSelectedAddons] = useState<VipAddon[]>([]);
  
  // Guest Details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [beverage, setBeverage] = useState(BEVERAGE_CHOICES[0]);
  const [notes, setNotes] = useState('');

  // Confirmed booking state
  const [confirmedBooking, setConfirmedBooking] = useState<BookingDetails | null>(null);

  // Search & Filter in Step 1
  const [step1Category, setStep1Category] = useState<string>('all');
  const [step1Search, setStep1Search] = useState<string>('');

  // Sync initial services when modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialSelectedServices.length > 0) {
        setSelectedServices(initialSelectedServices);
      } else if (selectedServices.length === 0) {
        // default to first popular
        setSelectedServices([SALON_SERVICES[0]]);
      }
      
      // Default date to tomorrow if not set
      if (!selectedDate) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        setSelectedDate(tomorrow.toISOString().split('T')[0]);
      }
      if (!selectedTimeSlot) {
        setSelectedTimeSlot('11:00 AM');
      }
    }
  }, [isOpen, initialSelectedServices]);

  // Generate realistic upcoming 14 days
  const upcomingDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      const iso = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = d.getDate();
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });
      dates.push({ iso, dayName, dayNum, monthName });
    }
    return dates;
  }, []);

  // Time slots (Morning, Afternoon, Evening)
  const timeSlots = {
    morning: ['09:30 AM', '10:15 AM', '11:00 AM', '11:45 AM'],
    afternoon: ['01:00 PM', '02:00 PM', '03:15 PM', '04:30 PM'],
    evening: ['05:30 PM', '06:15 PM', '07:00 PM', '07:45 PM']
  };

  // Calculations
  const servicesTotal = useMemo(() => selectedServices.reduce((sum, s) => sum + s.price, 0), [selectedServices]);
  const addonsTotal = useMemo(() => selectedAddons.reduce((sum, a) => sum + a.price, 0), [selectedAddons]);
  const totalAmount = servicesTotal + addonsTotal;

  const servicesMinutes = useMemo(() => selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0), [selectedServices]);
  const addonsMinutes = useMemo(() => selectedAddons.reduce((sum, a) => sum + a.durationMinutes, 0), [selectedAddons]);
  const totalDuration = servicesMinutes + addonsMinutes;

  const selectedSpecialist = useMemo(() => {
    return SALON_SPECIALISTS.find(s => s.id === selectedSpecialistId) || SALON_SPECIALISTS[4];
  }, [selectedSpecialistId]);

  if (!isOpen) return null;

  // Toggle service selection
  const handleToggleService = (service: SalonService) => {
    if (selectedServices.some(s => s.id === service.id)) {
      if (selectedServices.length === 1) {
        // Keep at least one or let them clear
        setSelectedServices([]);
      } else {
        setSelectedServices(selectedServices.filter(s => s.id !== service.id));
      }
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  // Toggle VIP addon
  const handleToggleAddon = (addon: VipAddon) => {
    if (selectedAddons.some(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  // Step 5 Validation & Complete Booking
  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      alert('Please fill out your name, email, and contact phone number.');
      return;
    }

    const newBooking: BookingDetails = {
      id: generateBookingId(),
      services: selectedServices,
      specialistId: selectedSpecialist.id,
      specialistName: selectedSpecialist.name,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      addons: selectedAddons,
      client: {
        fullName,
        email,
        phone,
        notes,
        beveragePreference: beverage,
      },
      totalAmount,
      totalDurationMinutes: totalDuration,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };

    // Save to parent state and localStorage
    onSaveBooking(newBooking);
    setConfirmedBooking(newBooking);
    setCurrentStep(6);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#FFE8C2', '#C8A27A', '#F7E7CE']
      });
    } catch {
      // ignore
    }
  };

  const getAddonIcon = (name: string) => {
    switch (name) {
      case 'Wine': return <Wine className="w-4 h-4 text-[#C8A27A]" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-[#C8A27A]" />;
      case 'Eye': return <Eye className="w-4 h-4 text-[#C8A27A]" />;
      case 'Gift': return <Gift className="w-4 h-4 text-[#C8A27A]" />;
      default: return <Sparkles className="w-4 h-4 text-[#C8A27A]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
        onClick={currentStep === 6 ? onClose : undefined} 
      />

      {/* Modal Dialog Window */}
      <div className="relative w-full max-w-4xl bg-[#111217] border border-[#2B2D3A] rounded-2xl sm:rounded-3xl shadow-2xl z-10 my-6 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-[#20222D] bg-[#14151C] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-[#C8A27A]/40 flex items-center justify-center bg-[#0C0D10]">
              <span className="font-serif text-sm font-bold text-gold-gradient">É</span>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-semibold text-white tracking-wide">
                {currentStep === 6 ? 'Reservation Confirmed' : 'Bespoke Online Reservation'}
              </h3>
              <p className="text-[11px] text-[#A09FA9] uppercase tracking-widest font-medium">
                Élixir Deluxe Salon & Spa Atelier
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#1C1E26] hover:bg-[#2A2C38] text-[#9A99A8] hover:text-white transition-all"
            aria-label="Close Reservation Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar (hidden on confirmation screen) */}
        {currentStep < 6 && (
          <div className="px-6 py-3 bg-[#0E0F14] border-b border-[#1C1E26] flex items-center justify-between gap-2 overflow-x-auto text-xs font-semibold uppercase tracking-wider">
            <div className={`flex items-center gap-1.5 ${currentStep >= 1 ? 'text-[#E6CA85]' : 'text-[#6C6B77]'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${currentStep >= 1 ? 'bg-[#C8A27A] text-black font-bold' : 'bg-[#20222C]'}`}>1</span>
              <span className="hidden sm:inline">Treatments</span>
            </div>
            <div className="w-4 h-[1px] bg-[#2A2C38]" />

            <div className={`flex items-center gap-1.5 ${currentStep >= 2 ? 'text-[#E6CA85]' : 'text-[#6C6B77]'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${currentStep >= 2 ? 'bg-[#C8A27A] text-black font-bold' : 'bg-[#20222C]'}`}>2</span>
              <span className="hidden sm:inline">Specialist</span>
            </div>
            <div className="w-4 h-[1px] bg-[#2A2C38]" />

            <div className={`flex items-center gap-1.5 ${currentStep >= 3 ? 'text-[#E6CA85]' : 'text-[#6C6B77]'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${currentStep >= 3 ? 'bg-[#C8A27A] text-black font-bold' : 'bg-[#20222C]'}`}>3</span>
              <span className="hidden sm:inline">Date & Time</span>
            </div>
            <div className="w-4 h-[1px] bg-[#2A2C38]" />

            <div className={`flex items-center gap-1.5 ${currentStep >= 4 ? 'text-[#E6CA85]' : 'text-[#6C6B77]'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${currentStep >= 4 ? 'bg-[#C8A27A] text-black font-bold' : 'bg-[#20222C]'}`}>4</span>
              <span className="hidden sm:inline">VIP Privileges</span>
            </div>
            <div className="w-4 h-[1px] bg-[#2A2C38]" />

            <div className={`flex items-center gap-1.5 ${currentStep >= 5 ? 'text-[#E6CA85]' : 'text-[#6C6B77]'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${currentStep >= 5 ? 'bg-[#C8A27A] text-black font-bold' : 'bg-[#20222C]'}`}>5</span>
              <span className="hidden sm:inline">Guest Details</span>
            </div>
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">

          {/* STEP 1: SELECT TREATMENTS */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xl font-serif text-white font-semibold">Select Your Desired Rituals</h4>
                  <p className="text-xs text-[#9B9AA8]">You may combine multiple hair, skincare, and spa treatments.</p>
                </div>

                {/* Search */}
                <input
                  type="text"
                  value={step1Search}
                  onChange={(e) => setStep1Search(e.target.value)}
                  placeholder="Filter treatments..."
                  className="w-full sm:w-56 px-3 py-1.5 bg-[#171821] border border-[#2C2E3B] rounded-lg text-xs text-white focus:outline-none focus:border-[#C8A27A]"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                {['all', 'hair', 'skin', 'nails', 'bridal', 'spa', 'men'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setStep1Category(cat)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                      step1Category === cat
                        ? 'bg-[#C8A27A] text-black'
                        : 'bg-[#181A22] text-[#9A99A8] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Services List Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[380px] overflow-y-auto pr-1">
                {SALON_SERVICES
                  .filter((s) => {
                    if (step1Category !== 'all' && s.category !== step1Category) return false;
                    if (step1Search && !s.name.toLowerCase().includes(step1Search.toLowerCase())) return false;
                    return true;
                  })
                  .map((service) => {
                    const isSelected = selectedServices.some(s => s.id === service.id);
                    return (
                      <div
                        key={service.id}
                        onClick={() => handleToggleService(service)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex gap-3 items-center justify-between ${
                          isSelected
                            ? 'bg-[#1D2B22] border-[#4E9F6E] shadow-sm'
                            : 'bg-[#15161E] border-[#252733] hover:border-[#C8A27A]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-14 h-14 rounded-lg object-cover shrink-0 brightness-90"
                          />
                          <div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-[#C8A27A]">
                              {service.category}
                            </div>
                            <h5 className="text-sm font-semibold text-white line-clamp-1">{service.name}</h5>
                            <div className="flex items-center gap-2 text-[11px] text-[#A09FA9] mt-0.5">
                              <span>{formatMinutesToDuration(service.durationMinutes)}</span>
                              <span>•</span>
                              <span className="font-semibold text-[#E6CA85]">{formatPrice(service.price, currency)}</span>
                            </div>
                          </div>
                        </div>

                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                          isSelected ? 'bg-[#4E9F6E] border-[#4E9F6E] text-white' : 'border-[#383A4A]'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT SPECIALIST */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div>
                <h4 className="text-xl font-serif text-white font-semibold">Choose Your Master Artisan</h4>
                <p className="text-xs text-[#9B9AA8]">Select a bespoke creative director or select optimal earliest availability.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SALON_SPECIALISTS.map((spec) => {
                  const isSelected = selectedSpecialistId === spec.id;
                  return (
                    <div
                      key={spec.id}
                      onClick={() => setSelectedSpecialistId(spec.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex gap-4 ${
                        isSelected
                          ? 'bg-[#1C1A16] border-[#C8A27A] shadow-[0_0_20px_rgba(200,162,90,0.15)]'
                          : 'bg-[#15161E] border-[#252733] hover:border-[#383A4A]'
                      }`}
                    >
                      <img
                        src={spec.avatar}
                        alt={spec.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#343644]"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold tracking-wider uppercase text-[#C8A27A]">
                            {spec.tier}
                          </span>
                          <span className="text-xs text-[#E6CA85] font-semibold">
                            ★ {spec.rating.toFixed(2)}
                          </span>
                        </div>
                        <h5 className="text-sm font-semibold text-white mt-0.5">{spec.name}</h5>
                        <p className="text-xs text-[#9B9AA8] line-clamp-1">{spec.role}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {spec.specialties.slice(0, 2).map((tag, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-[#1F202B] text-[10px] text-[#C4C3D0]">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: DATE & TIME */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-serif text-white font-semibold">Select Appointment Date & Time</h4>
                <p className="text-xs text-[#9B9AA8]">All appointments include private reception & consultation.</p>
              </div>

              {/* 14-Day Date Carousel */}
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#C8A27A] block mb-2.5">
                  1. Select Date
                </span>
                <div className="flex items-center gap-2.5 overflow-x-auto pb-3 scrollbar-none">
                  {upcomingDates.map((item) => {
                    const isSelected = selectedDate === item.iso;
                    return (
                      <button
                        key={item.iso}
                        onClick={() => setSelectedDate(item.iso)}
                        className={`flex flex-col items-center justify-center p-3 min-w-[72px] rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gold-gradient text-black border-transparent font-bold shadow-md'
                            : 'bg-[#15161E] text-[#B0AFBC] border-[#252733] hover:border-[#C8A27A]/40'
                        }`}
                      >
                        <span className="text-[10px] uppercase">{item.dayName}</span>
                        <span className="text-lg font-serif font-bold my-0.5">{item.dayNum}</span>
                        <span className="text-[10px]">{item.monthName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots (Morning, Afternoon, Evening) */}
              <div className="space-y-4">
                <span className="text-xs uppercase font-bold tracking-widest text-[#C8A27A] block">
                  2. Select Time Slot
                </span>

                <div className="space-y-3">
                  <div>
                    <span className="text-[11px] uppercase font-semibold text-[#8C8B99] mb-1.5 block">
                      Morning (09:00 AM – 12:00 PM)
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {timeSlots.morning.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all border ${
                            selectedTimeSlot === slot
                              ? 'bg-[#C8A27A] text-black border-[#C8A27A]'
                              : 'bg-[#161720] text-[#D1CFDC] border-[#262834] hover:border-[#C8A27A]/50'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] uppercase font-semibold text-[#8C8B99] mb-1.5 block">
                      Afternoon (12:00 PM – 05:00 PM)
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {timeSlots.afternoon.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all border ${
                            selectedTimeSlot === slot
                              ? 'bg-[#C8A27A] text-black border-[#C8A27A]'
                              : 'bg-[#161720] text-[#D1CFDC] border-[#262834] hover:border-[#C8A27A]/50'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] uppercase font-semibold text-[#8C8B99] mb-1.5 block">
                      Evening (05:00 PM – 09:00 PM)
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {timeSlots.evening.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all border ${
                            selectedTimeSlot === slot
                              ? 'bg-[#C8A27A] text-black border-[#C8A27A]'
                              : 'bg-[#161720] text-[#D1CFDC] border-[#262834] hover:border-[#C8A27A]/50'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: VIP PRIVILEGES & ADDONS */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div>
                <h4 className="text-xl font-serif text-white font-semibold">Elevate Your Visit with VIP Privileges</h4>
                <p className="text-xs text-[#9B9AA8]">Complementary additions and bespoke sensory upgrades.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {VIP_ADDONS.map((addon) => {
                  const isSelected = selectedAddons.some(a => a.id === addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => handleToggleAddon(addon)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#1F1E19] border-[#C8A27A] shadow-md'
                          : 'bg-[#15161E] border-[#252733] hover:border-[#383A4A]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-lg bg-[#242531]">
                              {getAddonIcon(addon.iconName)}
                            </div>
                            <h5 className="text-sm font-semibold text-white">{addon.name}</h5>
                          </div>
                          <span className="text-xs font-serif font-bold text-gold-gradient">
                            +{formatPrice(addon.price, currency)}
                          </span>
                        </div>
                        <p className="text-xs text-[#9E9DAA] font-light leading-relaxed">
                          {addon.description}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-[#232532]">
                        <span className="text-[#7A7987]">
                          {addon.durationMinutes > 0 ? `+${addon.durationMinutes} mins` : 'Included during session'}
                        </span>
                        <span className={`font-semibold uppercase tracking-wider text-[10px] ${
                          isSelected ? 'text-[#E6CA85]' : 'text-[#8A8998]'
                        }`}>
                          {isSelected ? '✓ Added to Visit' : '+ Add'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: GUEST DETAILS */}
          {currentStep === 5 && (
            <form onSubmit={handleConfirmReservation} className="space-y-5">
              <div>
                <h4 className="text-xl font-serif text-white font-semibold">Guest Information & Preferences</h4>
                <p className="text-xs text-[#9B9AA8]">We respect your utmost privacy. Details are strictly confidential.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase font-semibold tracking-wider text-[#A09FA9] block mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7987]" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full pl-9 pr-3 py-2.5 bg-[#171821] border border-[#2B2D3A] rounded-xl text-sm text-white focus:outline-none focus:border-[#C8A27A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase font-semibold tracking-wider text-[#A09FA9] block mb-1.5">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7987]" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 019-2834"
                      className="w-full pl-9 pr-3 py-2.5 bg-[#171821] border border-[#2B2D3A] rounded-xl text-sm text-white focus:outline-none focus:border-[#C8A27A]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs uppercase font-semibold tracking-wider text-[#A09FA9] block mb-1.5">
                    Email Address (for VIP Calendar confirmation) *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A7987]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="eleanor@luxury.com"
                      className="w-full pl-9 pr-3 py-2.5 bg-[#171821] border border-[#2B2D3A] rounded-xl text-sm text-white focus:outline-none focus:border-[#C8A27A]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs uppercase font-semibold tracking-wider text-[#A09FA9] block mb-1.5">
                    Complimentary Welcome Beverage Preference
                  </label>
                  <select
                    value={beverage}
                    onChange={(e) => setBeverage(e.target.value)}
                    className="w-full p-2.5 bg-[#171821] border border-[#2B2D3A] rounded-xl text-xs sm:text-sm text-[#E6CA85] focus:outline-none focus:border-[#C8A27A]"
                  >
                    {BEVERAGE_CHOICES.map((bev, idx) => (
                      <option key={idx} value={bev} className="bg-[#171821] text-white">
                        {bev}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs uppercase font-semibold tracking-wider text-[#A09FA9] block mb-1.5">
                    Special Inquiries, Allergies or Bridal Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Sensitive scalp, preparing for destination wedding, quiet session preferred..."
                    className="w-full p-3 bg-[#171821] border border-[#2B2D3A] rounded-xl text-xs text-white focus:outline-none focus:border-[#C8A27A]"
                  />
                </div>
              </div>

              {/* Terms Note */}
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#15161F] border border-[#242633] text-xs text-[#8E8D9C]">
                <ShieldCheck className="w-4 h-4 text-[#C8A27A] shrink-0 mt-0.5" />
                <span>
                  No immediate pre-payment charged. You may settle in salon via Black Card, Apple Pay, or cash. Free cancellation up to 12 hours prior.
                </span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gold-gradient text-[#0F1014] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase hover:opacity-95 shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm & Lock In Reservation</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 6: CONFIRMATION & VIP PASS */}
          {currentStep === 6 && confirmedBooking && (
            <div className="space-y-6 text-center py-2">
              <div className="w-16 h-16 rounded-full bg-[#1B291F] border border-[#4E9F6E] flex items-center justify-center mx-auto text-[#68D391]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs uppercase font-semibold tracking-widest text-[#C8A27A]">
                  Reservation ID: #{confirmedBooking.id}
                </span>
                <h4 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                  We Await Your Regal Presence
                </h4>
                <p className="text-xs sm:text-sm text-[#A09FA9] max-w-md mx-auto mt-1 font-light">
                  A personalized booking confirmation and calendar invite have been generated for {confirmedBooking.client.fullName}.
                </p>
              </div>

              {/* Digital VIP Pass Card */}
              <div className="glass-card-gold rounded-2xl p-6 max-w-lg mx-auto text-left space-y-4 border border-[#C8A27A]/40 shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-[#2C2E3C]">
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-widest text-[#C8A27A]">
                      G.P.Madhubani VIP Pass
                    </div>
                    <div className="text-sm font-serif font-bold text-white">
                      {confirmedBooking.date} • {confirmedBooking.timeSlot}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase text-[#888796] block">Estimated Total</span>
                    <span className="text-lg font-serif font-bold text-gold-gradient">
                      {formatPrice(confirmedBooking.totalAmount, currency)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[#888796] block text-[10px] uppercase">Selected Rituals</span>
                    <span className="text-white font-medium">
                      {confirmedBooking.services.map(s => s.name).join(' + ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-[#888796] block text-[10px] uppercase">Master Specialist</span>
                      <span className="text-[#E6CA85] font-medium">{confirmedBooking.specialistName}</span>
                    </div>
                    <div>
                      <span className="text-[#888796] block text-[10px] uppercase">Duration</span>
                      <span className="text-white">{formatMinutesToDuration(confirmedBooking.totalDurationMinutes)}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[#888796] block text-[10px] uppercase">Welcome Beverage</span>
                    <span className="text-[#D1CFDC]">{confirmedBooking.client.beveragePreference}</span>
                  </div>

                  <div>
                    <span className="text-[#888796] block text-[10px] uppercase">Salon Location</span>
                    <span className="text-[#D1CFDC]">{SALON_INFO.fullAddress}</span>
                  </div>
                </div>

                {/* Calendar & Share Actions */}
                <div className="pt-3 border-t border-[#2C2E3C] grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => downloadIcsFile(confirmedBooking)}
                    className="py-2 px-3 rounded-lg bg-[#1D1F2A] hover:bg-[#282B3A] text-[#E6CA85] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .ICS</span>
                  </button>

                  <a
                    href={getGoogleCalendarUrl(confirmedBooking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 rounded-lg bg-[#1D1F2A] hover:bg-[#282B3A] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <CalendarIcon className="w-3.5 h-3.5 text-[#C8A27A]" />
                    <span>Google Calendar</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/916273291201?text=Hi%20G.P.Madhubani%20Salon%20Concierge,%20I%20have%20confirmed%20reservation%20${confirmedBooking.id}%20for%20${encodeURIComponent(confirmedBooking.client.fullName)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/30 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Notify Concierge (06273291201)</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gold-gradient text-black text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all"
                >
                  Close & Done
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Sticky Summary & Step Controls */}
        {currentStep < 6 && (
          <div className="px-6 py-4 bg-[#14151C] border-t border-[#20222D] flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Live Summary Bar */}
            <div className="flex items-center gap-4 text-xs w-full sm:w-auto justify-between sm:justify-start">
              <div>
                <span className="text-[#888796] block text-[10px] uppercase">Ritual Subtotal</span>
                <span className="text-base font-serif font-bold text-gold-gradient">
                  {formatPrice(totalAmount, currency)}
                </span>
              </div>
              <div className="h-6 w-[1px] bg-[#2A2C38]" />
              <div>
                <span className="text-[#888796] block text-[10px] uppercase">Est. Duration</span>
                <span className="text-white font-semibold">
                  {formatMinutesToDuration(totalDuration)}
                </span>
              </div>
            </div>

            {/* Back & Next Navigation Buttons */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="px-4 py-2.5 rounded-xl bg-[#191A24] border border-[#2E303E] text-xs font-semibold text-[#B0AFBC] hover:text-white transition-all flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              )}

              {currentStep < 5 ? (
                <button
                  onClick={() => {
                    if (currentStep === 1 && selectedServices.length === 0) {
                      alert('Please select at least one treatment to continue.');
                      return;
                    }
                    setCurrentStep(currentStep + 1);
                  }}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gold-gradient text-[#0F1014] text-xs font-bold tracking-widest uppercase hover:opacity-95 transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleConfirmReservation}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gold-gradient text-[#0F1014] text-xs font-bold tracking-widest uppercase hover:opacity-95 transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Reserve Visit</span>
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
