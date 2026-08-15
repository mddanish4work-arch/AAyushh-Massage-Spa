import { BookingDetails } from '../types/salon';

export const CURRENCY_SYMBOLS: Record<string, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  INR: { symbol: '₹', rate: 86.5, label: 'INR (₹)' }
};

export function formatPrice(priceUSD: number, currency: string = 'USD'): string {
  const curr = CURRENCY_SYMBOLS[currency] || CURRENCY_SYMBOLS.USD;
  const converted = Math.round(priceUSD * curr.rate);
  return `${curr.symbol}${converted.toLocaleString()}`;
}

export function formatMinutesToDuration(mins: number): string {
  if (mins < 60) return `${mins} mins`;
  const hours = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  if (remainingMins === 0) return `${hours} hr${hours > 1 ? 's' : ''}`;
  return `${hours} hr ${remainingMins} min`;
}

export function generateBookingId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'GPM-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function generateCalendarIcs(booking: BookingDetails): string {
  const cleanDate = booking.date.replace(/-/g, '');
  const startTime = booking.timeSlot.replace(/[^0-9APMapm]/g, '');
  // Default start hour parsing
  let hour = 10;
  if (booking.timeSlot.includes('PM') && !booking.timeSlot.includes('12')) {
    const raw = parseInt(booking.timeSlot, 10);
    hour = raw + 12;
  } else {
    hour = parseInt(booking.timeSlot, 10) || 10;
  }
  const startIso = `${cleanDate}T${String(hour).padStart(2, '0')}0000Z`;
  const endIso = `${cleanDate}T${String(hour + Math.ceil(booking.totalDurationMinutes / 60)).padStart(2, '0')}0000Z`;

  const servicesNames = booking.services.map(s => s.name).join(', ');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GP Madhubani Deluxe Salon//Appointment//EN',
    'BEGIN:VEVENT',
    `UID:${booking.id}@gpmadhubani.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:${startIso}`,
    `DTEND:${endIso}`,
    `SUMMARY:Appointment at G.P.Madhubani Salon: ${booking.services[0]?.name || 'Treatment'}`,
    `DESCRIPTION:Reservation Ref: ${booking.id}\\nServices: ${servicesNames}\\nSpecialist: ${booking.specialistName}\\nPhone: 06273291201`,
    'LOCATION:Government Polytechnic, Madhubani, Araria Sangram, Jhanjharpur, Tulapatganj, Pin- 847109, Bihar',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  return icsContent;
}

export function downloadIcsFile(booking: BookingDetails) {
  const ics = generateCalendarIcs(booking);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `GPMadhubani-Salon-${booking.id}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function getGoogleCalendarUrl(booking: BookingDetails): string {
  const title = encodeURIComponent(`G.P.Madhubani Salon: ${booking.services.map(s => s.name).join(', ')}`);
  const details = encodeURIComponent(
    `Reservation Ref: ${booking.id}\nSpecialist: ${booking.specialistName}\nGuest: ${booking.client.fullName}\nDuration: ${booking.totalDurationMinutes} mins\nSalon Contact: 06273291201 | govpolytechnicmdb@gmail.com`
  );
  const location = encodeURIComponent('Government Polytechnic, Madhubani, Araria Sangram, Jhanjharpur, Tulapatganj, Pin- 847109, Bihar');
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
}
