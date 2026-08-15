import React, { useState } from 'react';
import { Sparkles, Calendar, ArrowUpRight, Camera } from 'lucide-react';
import { LOOKBOOK_ITEMS, SALON_SERVICES } from '../data/salonData';
import { SalonService } from '../types/salon';

interface LookbookGalleryProps {
  onBookService: (service: SalonService) => void;
}

export const LookbookGallery: React.FC<LookbookGalleryProps> = ({ onBookService }) => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Hair Couture', 'Skincare', 'Bridal', 'Men’s Grooming', 'Nail Art'];

  const filteredItems = activeTab === 'All' 
    ? LOOKBOOK_ITEMS 
    : LOOKBOOK_ITEMS.filter(item => item.category === activeTab);

  const handleBookLook = (serviceId?: string) => {
    if (!serviceId) return;
    const found = SALON_SERVICES.find(s => s.id === serviceId);
    if (found) {
      onBookService(found);
    }
  };

  return (
    <section id="lookbook" className="py-24 bg-[#0A0B0E] border-t border-[#1C1E26]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16171F] border border-[#C8A27A]/30 text-[#E6CA85] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              <Camera className="w-3.5 h-3.5 text-[#C8A27A]" />
              <span>The Visual Anthology</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#FAF7EE] tracking-tight">
              Haute Transformations & <span className="italic text-gold-gradient font-normal">Lookbook</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all border ${
                  activeTab === cat
                    ? 'bg-[#C8A27A] text-black border-[#C8A27A]'
                    : 'bg-[#14151C] text-[#A09FA9] border-[#252633] hover:border-[#383A4A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden bg-[#13141B] border border-[#232530] hover:border-[#C8A27A]/60 transition-all duration-500 shadow-lg"
            >
              {/* Image */}
              <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-95"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D11] via-[#0C0D11]/30 to-transparent" />

                {/* Floating Category Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-black/70 text-[#E6CA85] border border-[#C8A27A]/30 backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/95 to-transparent">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#C8A27A] font-medium">
                      Curated by {item.stylistName}
                    </span>
                    <h3 className="text-xl font-serif font-semibold text-white mt-0.5">
                      {item.title}
                    </h3>
                  </div>

                  {item.serviceId && (
                    <button
                      onClick={() => handleBookLook(item.serviceId)}
                      className="p-3 rounded-full bg-gold-gradient text-black hover:scale-110 transition-transform shadow-lg cursor-pointer shrink-0"
                      title="Reserve this style"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <p className="text-xs text-[#B2B1BE] font-light mt-2 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
