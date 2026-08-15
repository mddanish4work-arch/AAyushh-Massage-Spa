import React from 'react';
import { Star, Quote, Sparkles, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/salonData';

export const ClientTestimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#0D0E12] border-t border-[#1C1E26]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181922] border border-[#C8A27A]/30 text-[#E6CA85] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            <Star className="w-3.5 h-3.5 fill-[#C8A27A] text-[#C8A27A]" />
            <span>Patron Accolades</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#FAF7EE] tracking-tight mb-4">
            Treasured Words from <span className="italic text-gold-gradient font-normal">Our Patrons</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A5A4B1] font-light leading-relaxed">
            From high-fashion editorial icons to discerning clientele who demand nothing short of perfection.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-[#232530] hover:border-[#C8A27A]/50 transition-all flex flex-col justify-between relative group"
            >
              <div>
                <Quote className="w-8 h-8 text-[#C8A27A]/30 mb-4 group-hover:text-[#C8A27A]/60 transition-colors" />
                
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E6CA85] text-[#E6CA85]" />
                  ))}
                </div>

                <p className="text-sm text-[#CBC9D4] font-light leading-relaxed mb-6 italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#1F212C] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.clientName}
                    className="w-11 h-11 rounded-full object-cover border border-[#C8A27A]/40"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-white">{t.clientName}</h4>
                    <p className="text-[11px] text-[#A09FA9]">{t.role}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-[#C8A27A] font-semibold block uppercase">
                    Verified Visit
                  </span>
                  <span className="text-[10px] text-[#7A7987]">{t.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* VIP Membership Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#17161A] via-[#1F1D25] to-[#17161A] border border-[#C8A27A]/40 p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <span className="px-3.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#C8A27A] text-black inline-block mb-3">
              By Invitation & Registration
            </span>
            <h3 className="text-2xl sm:text-4xl font-serif text-white font-semibold mb-3">
              The G.P.Madhubani Private Gold Tier Membership
            </h3>
            <p className="text-xs sm:text-sm text-[#B7B6C2] max-w-xl mx-auto mb-6 font-light leading-relaxed">
              Enjoy guaranteed priority same-day booking, complimentary blowouts with every facial, access to private bridal fitting suites, and exclusive masterclass previews.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold uppercase tracking-wider text-[#E6CA85]">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#C8A27A]" /> 20% Privilege on Retail</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#C8A27A]" /> Private Valet & Champagne</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#C8A27A]" /> Dedicated Concierge Line</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
