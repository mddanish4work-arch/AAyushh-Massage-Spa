import React from 'react';
import { Award, Star, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';
import { SALON_SPECIALISTS } from '../data/salonData';
import { Specialist } from '../types/salon';

interface StylistsShowcaseProps {
  onBookWithSpecialist: (specialistId: string) => void;
}

export const StylistsShowcase: React.FC<StylistsShowcaseProps> = ({ onBookWithSpecialist }) => {
  // Exclude 'any' for the showcase display
  const featuredArtists = SALON_SPECIALISTS.filter(s => s.id !== 'spec-any');

  return (
    <section id="stylists" className="py-24 bg-[#0D0E12] border-t border-[#1C1E26]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181922] border border-[#C8A27A]/30 text-[#E6CA85] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            <Award className="w-3.5 h-3.5 text-[#C8A27A]" />
            <span>World-Class Talent</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#FBF9F5] tracking-tight mb-4">
            Meet the <span className="italic text-gold-gradient font-normal">Master Artisans</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A5A4B1] font-light leading-relaxed">
            Internationally trained at Paris, London, and Milan fashion institutions, our directors combine artistic vision with botanical mastery.
          </p>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredArtists.map((artist) => (
            <div
              key={artist.id}
              className="glass-card rounded-2xl p-6 border border-[#232530] hover:border-[#C8A27A]/60 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Artist Photo */}
                <div className="relative h-64 w-full rounded-xl overflow-hidden mb-5">
                  <img
                    src={artist.avatar}
                    alt={artist.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-95"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D11] via-transparent to-transparent" />
                  
                  {/* Rating Badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-sm border border-white/10 text-xs font-semibold text-[#E6CA85]">
                    <Star className="w-3.5 h-3.5 fill-[#E6CA85]" />
                    <span>{artist.rating.toFixed(2)}</span>
                    <span className="text-[10px] text-[#A0A0AA]">({artist.reviewsCount})</span>
                  </div>
                </div>

                {/* Info */}
                <div className="text-[10px] uppercase font-bold tracking-widest text-[#C8A27A] mb-1">
                  {artist.tier} • {artist.experienceYears} Yrs Exp
                </div>
                <h3 className="text-xl font-serif font-semibold text-white group-hover:text-[#E6CA85] transition-colors">
                  {artist.name}
                </h3>
                <p className="text-xs text-[#E6CA85]/80 font-light mb-3 italic">
                  {artist.role}
                </p>

                <p className="text-xs text-[#A09FA9] font-light leading-relaxed mb-4 line-clamp-3">
                  {artist.bio}
                </p>

                {/* Specialties Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {artist.specialties.map((spec, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-[#171822] text-[10px] text-[#C4C3D0] border border-[#272935]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => onBookWithSpecialist(artist.id)}
                className="w-full py-2.5 rounded-xl bg-[#191A23] hover:bg-[#C8A27A] text-[#E6CA85] hover:text-black border border-[#2D2E3B] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book with {artist.name.split(' ')[0]}</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
