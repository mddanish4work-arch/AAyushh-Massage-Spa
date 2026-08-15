import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  ArrowRight, 
  Check, 
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenAIStylist: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenAIStylist }) => {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setSubscribed(true);
    setEmailInput('');
  };

  return (
    <footer id="location" className="bg-[#07080A] text-[#C4C3D0] border-t border-[#1C1E26] relative overflow-hidden">
      {/* Top Gold Accent Border */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C8A27A] to-transparent opacity-50" />

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#C8A27A]/50 flex items-center justify-center bg-[#13141B]">
                <span className="font-serif text-sm font-bold text-gold-gradient">GP</span>
              </div>
              <div>
                <span className="font-serif tracking-[0.2em] text-lg font-bold text-white uppercase block">
                  G.P.MADHUBANI
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#8E8D9C] font-medium block">
                  Deluxe Salon & Spa
                </span>
              </div>
            </div>

            <p className="text-xs text-[#9B9AA8] font-light leading-relaxed">
              Premier destination for Haute Coiffure, royal bridal couture, aesthetic skincare rituals, and bespoke wellness in Bihar.
            </p>

            {/* Social Handles */}
            <div className="pt-2 space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E6CA85] block">
                Official Social Channels
              </span>
              <div className="flex flex-col gap-2">
                <a
                  href={SALON_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#14151C] hover:bg-[#1E202B] border border-[#252733] hover:border-[#C8A27A]/50 transition-all text-xs text-[#A09FA9] hover:text-[#E6CA85] group"
                >
                  <Facebook className="w-4 h-4 text-[#1877F2] shrink-0" />
                  <span className="font-medium text-[11px] truncate">Facebook: {SALON_INFO.facebookHandle}</span>
                </a>
                <a
                  href={SALON_INFO.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#14151C] hover:bg-[#1E202B] border border-[#252733] hover:border-[#C8A27A]/50 transition-all text-xs text-[#A09FA9] hover:text-[#E6CA85] group"
                >
                  <Twitter className="w-4 h-4 text-[#1DA1F2] shrink-0" />
                  <span className="font-medium text-[11px] truncate">Twitter: {SALON_INFO.twitterHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Atelier Hours */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-[0.25em] text-[#E6CA85]">
              Atelier Hours
            </h4>
            <div className="space-y-2.5 text-xs text-[#A09FA9]">
              {SALON_INFO.hours.map((h, i) => (
                <div key={i} className="flex flex-col pb-2 border-b border-[#1A1C24]">
                  <span className="text-white font-medium">{h.days}</span>
                  <span className="text-[#C8A27A]">{h.time}</span>
                </div>
              ))}
              <p className="text-[11px] text-[#7A7987] italic pt-1">
                * VIP Bridal chamber & private suite reservations available on prior appointment.
              </p>
            </div>
          </div>

          {/* Location & Direct Concierge */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-[0.25em] text-[#E6CA85]">
              Location & Concierge
            </h4>
            <div className="space-y-3 text-xs text-[#A09FA9]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A27A] shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <p className="text-white font-medium">Government Polytechnic , Madhubani</p>
                  <p>Araria Sangram , Jhanjharpur</p>
                  <p className="text-[#E6CA85]">Tulapatganj, Pin- 847109</p>
                  <p className="text-[11px] text-[#7A7987]">District Madhubani, Bihar</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#C8A27A] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#7A7987] block uppercase font-medium">Mobile / Phone</span>
                  <a href={`tel:${SALON_INFO.phone}`} className="text-white font-semibold hover:text-[#E6CA85] transition-colors text-sm">
                    {SALON_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A27A] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#7A7987] block uppercase font-medium">Official Email</span>
                  <a href={`mailto:${SALON_INFO.email}`} className="text-[#D0CFD8] hover:text-[#E6CA85] transition-colors break-all">
                    {SALON_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenBooking}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#14151D] border border-[#C8A27A]/40 text-[#E6CA85] hover:bg-[#C8A27A] hover:text-black transition-all text-xs font-semibold uppercase tracking-wider text-center block"
                >
                  Book Appointment Now
                </button>
              </div>
            </div>
          </div>

          {/* VIP Newsletter & Privilege */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-[0.25em] text-[#E6CA85]">
              The G.P. Gazette
            </h4>
            <p className="text-xs text-[#9B9AA8] font-light leading-relaxed">
              Subscribe to receive seasonal treatment previews, bridal packages, and a <strong>15% privilege code</strong> for your next visit.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-[#14241B] border border-[#3E855A] text-xs text-[#68D391] flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Welcome to the circle. Privilege code sent.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email..."
                    className="w-full pl-3 pr-10 py-2.5 bg-[#14151D] border border-[#272936] rounded-xl text-xs text-white placeholder-[#686774] focus:outline-none focus:border-[#C8A27A]"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-[#C8A27A] text-black hover:opacity-90 transition-opacity"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-[#6E6D7A] block">
                  Strictly confidential. No spam guaranteed.
                </span>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#161822] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7987]">
          <div>
            © {new Date().getFullYear()} G.P.Madhubani Deluxe Salon & Spa. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#services" className="hover:text-white transition-colors">Treatments</a>
            <a href="#lookbook" className="hover:text-white transition-colors">Lookbook</a>
            <a href="#stylists" className="hover:text-white transition-colors">Stylists</a>
            <button onClick={onOpenAIStylist} className="hover:text-[#E6CA85] transition-colors">AI Consultation</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
