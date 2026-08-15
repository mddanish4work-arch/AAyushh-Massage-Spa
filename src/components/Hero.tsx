import React from 'react';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Award, Star, Compass } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenAIStylist: () => void;
  onExploreMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onOpenAIStylist,
  onExploreMenu,
}) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-12 pb-20 bg-[#0A0B0E]">
      {/* Background Image with Dark Vignette & Gold Glow */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85"
          alt="Élixir Deluxe Salon Interior"
          className="w-full h-full object-cover object-center opacity-25 scale-105 filter brightness-75 contrast-125 transition-transform duration-10000 hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D10] via-[#0C0D10]/85 to-[#0C0D10]/60" />
        <div className="absolute inset-0 bg-gold-glow pointer-events-none" />
      </div>

      {/* Decorative Gold Rings / Subtle Elements */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full border border-[#C8A27A]/10 pointer-events-none blur-sm" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full border border-[#C8A27A]/10 pointer-events-none blur-sm" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Prestige Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16171E]/90 border border-[#C8A27A]/30 text-[#E6CA85] text-xs font-medium tracking-[0.25em] uppercase mb-8 backdrop-blur-md shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#C8A27A]" />
          <span>G.P.Madhubani • Premier Luxury Salon & Spa</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light text-[#FDFCF9] tracking-tight leading-[1.1] max-w-4xl mb-6">
          The Art of <span className="italic font-normal text-gold-gradient">Haute Coiffure</span> & Bespoke Radiance
        </h1>

        {/* Subtitle */}
        <p className="text-[#B5B5C0] text-base sm:text-lg lg:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Immerse in private luxury suites, master French balayage, clinical HydraFacial rejuvenation, and royal bridal couture tailored to your unique essence.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md sm:max-w-none mb-16">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gold-gradient text-[#0F1014] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase hover:shadow-[0_0_35px_rgba(200,162,90,0.5)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 cursor-pointer shadow-xl"
          >
            <Calendar className="w-4 h-4 text-[#0F1014]" />
            <span>Reserve Appointment</span>
            <ArrowRight className="w-4 h-4 text-[#0F1014]" />
          </button>

          <button
            onClick={onOpenAIStylist}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#14151B]/90 hover:bg-[#1C1E26] text-[#E6CA85] border border-[#C8A27A]/40 text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase transition-all backdrop-blur-md flex items-center justify-center gap-2.5 shadow-lg group"
          >
            <Sparkles className="w-4 h-4 text-[#E6CA85] group-hover:rotate-12 transition-transform" />
            <span>Ayush AI Beauty Stylist</span>
          </button>

          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-6 py-4 rounded-full bg-transparent hover:bg-white/5 text-[#D1D1DB] hover:text-white border border-[#33353F] text-xs sm:text-sm font-medium tracking-[0.15em] uppercase transition-all flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4 text-[#A0A0AA]" />
            <span>Explore Menu</span>
          </button>
        </div>

        {/* Luxury Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-5xl text-left">
          <div className="glass-card rounded-xl p-4 sm:p-5 border border-[#232530] hover:border-[#C8A27A]/40 transition-all group">
            <div className="flex items-center gap-2 text-[#E6CA85] mb-1.5">
              <Star className="w-4 h-4 fill-[#E6CA85]" />
              <span className="text-lg font-serif font-bold text-[#F3EFE6]">4.98 / 5.0</span>
            </div>
            <p className="text-xs text-[#9B9BA7] font-light">Over 1,200+ Verified 5-Star Reviews</p>
          </div>

          <div className="glass-card rounded-xl p-4 sm:p-5 border border-[#232530] hover:border-[#C8A27A]/40 transition-all group">
            <div className="flex items-center gap-2 text-[#E6CA85] mb-1.5">
              <Award className="w-4 h-4" />
              <span className="text-lg font-serif font-bold text-[#F3EFE6]">Master Artists</span>
            </div>
            <p className="text-xs text-[#9B9BA7] font-light">Paris & Milan Fashion Week Directors</p>
          </div>

          <div className="glass-card rounded-xl p-4 sm:p-5 border border-[#232530] hover:border-[#C8A27A]/40 transition-all group">
            <div className="flex items-center gap-2 text-[#E6CA85] mb-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-lg font-serif font-bold text-[#F3EFE6]">VIP Suites</span>
            </div>
            <p className="text-xs text-[#9B9BA7] font-light">Private Soundscapes & Champagne Bar</p>
          </div>

          <div className="glass-card rounded-xl p-4 sm:p-5 border border-[#232530] hover:border-[#C8A27A]/40 transition-all group">
            <div className="flex items-center gap-2 text-[#E6CA85] mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span className="text-lg font-serif font-bold text-[#F3EFE6]">Haute Care</span>
            </div>
            <p className="text-xs text-[#9B9BA7] font-light">Kérastase, Olaplex & Augustinus Bader</p>
          </div>
        </div>

        {/* Press / Editorial Recognition Bar */}
        <div className="mt-16 pt-8 border-t border-[#1C1E26] w-full max-w-4xl flex flex-col items-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#7A7B88] mb-4 font-medium">
            Acclaimed & Featured In Premier Publications
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-50 grayscale hover:grayscale-0 transition-all text-xs tracking-[0.25em] font-serif font-bold text-[#D0CFD8]">
            <span className="hover:text-[#E6CA85] transition-colors">VOGUE</span>
            <span className="hover:text-[#E6CA85] transition-colors">HARPER’S BAZAAR</span>
            <span className="hover:text-[#E6CA85] transition-colors">ELLE INTERNATIONAL</span>
            <span className="hover:text-[#E6CA85] transition-colors">L’OFFICIEL</span>
            <span className="hover:text-[#E6CA85] transition-colors">VANITY FAIR</span>
          </div>
        </div>
      </div>
    </section>
  );
};
