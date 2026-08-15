import React from 'react';
import { X, Clock, Sparkles, Check, Plus, Calendar, ShieldCheck, Heart } from 'lucide-react';
import { SalonService } from '../types/salon';
import { formatPrice, formatMinutesToDuration } from '../utils/formatters';

interface ServiceDetailModalProps {
  service: SalonService | null;
  onClose: () => void;
  onSelectService: (service: SalonService) => void;
  onBookDirect: (service: SalonService) => void;
  isSelected: boolean;
  currency: string;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectService,
  onBookDirect,
  isSelected,
  currency,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-[#12141A] border border-[#2D2E3B] rounded-2xl overflow-hidden shadow-2xl z-10 my-8">
        {/* Header Image with Gradient */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover object-center brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-[#12141A]/40 to-black/60" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-white/80 hover:text-white transition-all backdrop-blur-sm border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category Pill */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#C8A27A]/90 text-black shadow-md">
              {service.category}
            </span>
            {service.popular && (
              <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-[#181922] text-[#E6CA85] border border-[#C8A27A]/50">
                Signature Favorite
              </span>
            )}
          </div>

          {/* Title & Tagline on Image */}
          <div className="absolute bottom-4 left-6 right-6">
            <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white tracking-wide">
              {service.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#E6CA85] mt-1 font-light italic">
              {service.tagline}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Key Metrics (Price, Duration, Suitability) */}
          <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#191A23] border border-[#272935] text-center">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#9494A0] block">Price</span>
              <span className="text-lg sm:text-xl font-serif font-bold text-gold-gradient">
                {formatPrice(service.price, currency)}
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#9494A0] block">Duration</span>
              <div className="flex items-center justify-center gap-1 text-sm sm:text-base font-semibold text-[#F0EDDF]">
                <Clock className="w-3.5 h-3.5 text-[#C8A27A]" />
                <span>{formatMinutesToDuration(service.durationMinutes)}</span>
              </div>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#9494A0] block">Experience</span>
              <span className="text-xs sm:text-sm font-semibold text-[#E6CA85]">
                Haute Luxury
              </span>
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#C8A27A] mb-2">
              The Treatment Ritual
            </h4>
            <p className="text-sm text-[#CBC9D4] leading-relaxed font-light">
              {service.description}
            </p>
          </div>

          {/* Inclusions */}
          {service.includes && service.includes.length > 0 && (
            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#C8A27A] mb-3">
                Included In Your Session
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {service.includes.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-[#E0DFE7] bg-[#161720] px-3 py-2 rounded-lg border border-[#232430]">
                    <div className="w-4 h-4 rounded-full bg-[#C8A27A]/20 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-[#E6CA85]" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Luxury Care Products */}
          {service.recommendedProducts && service.recommendedProducts.length > 0 && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#171822] to-[#1D1E2B] border border-[#2D2E3B]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E6CA85] uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A27A]" />
                <span>Premium Formulations Applied</span>
              </div>
              <p className="text-xs text-[#A0A0AA]">
                Infused with {service.recommendedProducts.join(', ')} for enduring clinical results.
              </p>
            </div>
          )}

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => onSelectService(service)}
              className={`w-full sm:flex-1 py-3.5 px-4 rounded-xl text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 border ${
                isSelected
                  ? 'bg-[#1D2B22] border-[#4E9F6E] text-[#7DE2A6]'
                  : 'bg-[#181A22] border-[#343644] text-[#E0DFE7] hover:border-[#C8A27A] hover:text-[#E6CA85]'
              }`}
            >
              {isSelected ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added To Ritual</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-[#C8A27A]" />
                  <span>Add To Ritual</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                onClose();
                onBookDirect(service);
              }}
              className="w-full sm:flex-1 py-3.5 px-4 rounded-xl bg-gold-gradient text-[#0F1014] text-xs font-bold tracking-widest uppercase hover:opacity-95 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#0F1014]" />
              <span>Book This Service Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
