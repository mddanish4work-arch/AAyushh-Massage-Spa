import React from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Download, 
  Trash2, 
  ExternalLink, 
  Phone, 
  CheckCircle2, 
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { BookingDetails } from '../types/salon';
import { formatPrice, formatMinutesToDuration, downloadIcsFile, getGoogleCalendarUrl } from '../utils/formatters';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: BookingDetails[];
  onCancelBooking: (bookingId: string) => void;
  onNewBookingClick: () => void;
  currency: string;
}

export const MyBookingsModal: React.FC<MyBookingsModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onCancelBooking,
  onNewBookingClick,
  currency,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />

      <div className="relative w-full max-w-2xl bg-[#111319] border border-[#2B2D3C] rounded-2xl sm:rounded-3xl shadow-2xl z-10 my-6 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#202230] bg-[#151722] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-[#C8A27A]/40 flex items-center justify-center bg-[#0C0D10]">
              <Calendar className="w-4 h-4 text-[#E6CA85]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-semibold text-white">
                My Salon Reservations
              </h3>
              <p className="text-[11px] text-[#A09FA9] uppercase tracking-widest font-medium">
                Manage Your Scheduled Luxury Appointments
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#1C1E2A] hover:bg-[#282B3A] text-[#9A99A8] hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#171822] border border-[#2B2D3C] flex items-center justify-center mx-auto text-[#7A7987]">
                <Calendar className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-serif font-semibold text-white">No Active Reservations</h4>
              <p className="text-xs text-[#9A99A8] max-w-sm mx-auto font-light">
                You currently have no scheduled appointments at G.P.Madhubani Deluxe Salon & Spa. Reserve your bespoke experience today.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onNewBookingClick();
                }}
                className="mt-2 px-6 py-2.5 rounded-xl bg-gold-gradient text-black text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all cursor-pointer shadow-md"
              >
                Book An Appointment
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => {
                const isCancelled = booking.status === 'cancelled';
                return (
                  <div
                    key={booking.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      isCancelled
                        ? 'bg-[#15161C]/50 border-[#23242C] opacity-60'
                        : 'bg-[#161722] border-[#2A2C3C] shadow-lg'
                    }`}
                  >
                    {/* Top row */}
                    <div className="flex items-center justify-between pb-3 border-b border-[#242634]">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#C8A27A]">
                          Ref: #{booking.id}
                        </span>
                        <h4 className="text-base font-serif font-bold text-white mt-0.5">
                          {booking.date} • {booking.timeSlot}
                        </h4>
                      </div>

                      <div className="text-right">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isCancelled
                            ? 'bg-red-950/60 text-red-400 border border-red-800/40'
                            : 'bg-[#1C2C22] text-[#7DE2A6] border border-[#4E9F6E]/40'
                        }`}>
                          {isCancelled ? 'Cancelled' : 'Confirmed'}
                        </span>
                        <div className="text-sm font-serif font-bold text-gold-gradient mt-1">
                          {formatPrice(booking.totalAmount, currency)}
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="py-3 space-y-1.5 text-xs text-[#B5B4C2]">
                      <div>
                        <span className="text-[#7A7987]">Rituals: </span>
                        <span className="text-white font-medium">
                          {booking.services.map(s => s.name).join(', ')}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-[11px]">
                        <span>Specialist: <strong className="text-[#E6CA85]">{booking.specialistName}</strong></span>
                        <span>•</span>
                        <span>Duration: {formatMinutesToDuration(booking.totalDurationMinutes)}</span>
                      </div>
                      {booking.client.beveragePreference && (
                        <div className="text-[11px] text-[#9A99A8]">
                          Welcome drink: {booking.client.beveragePreference}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    {!isCancelled && (
                      <div className="pt-3 border-t border-[#242634] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => downloadIcsFile(booking)}
                            className="px-3 py-1.5 rounded-lg bg-[#1F212D] hover:bg-[#2B2D3D] text-xs text-[#E6CA85] font-medium flex items-center gap-1.5 transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>.ICS Pass</span>
                          </button>

                          <a
                            href={getGoogleCalendarUrl(booking)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-[#1F212D] hover:bg-[#2B2D3D] text-xs text-white font-medium flex items-center gap-1.5 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-[#C8A27A]" />
                            <span>Google Cal</span>
                          </a>
                        </div>

                        <button
                          onClick={() => {
                            if (window.confirm('Are you sure you wish to cancel this reservation?')) {
                              onCancelBooking(booking.id);
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-xs text-red-300 font-medium flex items-center gap-1.5 border border-red-800/30 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Cancel Booking</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#14151C] border-t border-[#20222D] flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onNewBookingClick();
            }}
            className="px-4 py-2 rounded-xl bg-[#1D1F2B] text-[#E6CA85] border border-[#2D3042] text-xs font-semibold hover:border-[#C8A27A] transition-colors"
          >
            + New Appointment
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gold-gradient text-black text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
