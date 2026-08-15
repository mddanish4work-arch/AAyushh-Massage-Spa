import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Sparkles, 
  Clock, 
  Plus, 
  Check, 
  Eye, 
  SlidersHorizontal, 
  Scissors, 
  Flame, 
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { SalonService, ServiceCategory } from '../types/salon';
import { SALON_SERVICES } from '../data/salonData';
import { formatPrice, formatMinutesToDuration } from '../utils/formatters';

interface ServiceMenuProps {
  onOpenBooking: () => void;
  selectedServices: SalonService[];
  onToggleService: (service: SalonService) => void;
  onViewServiceDetail: (service: SalonService) => void;
  onBookDirectService: (service: SalonService) => void;
  currency: string;
}

const CATEGORIES: { id: ServiceCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All Curations', icon: '✨' },
  { id: 'hair', label: 'Hair Couture', icon: '✂️' },
  { id: 'skin', label: 'Aesthetic Skin & Facials', icon: '💎' },
  { id: 'nails', label: 'Nail Lounge & Art', icon: '💅' },
  { id: 'bridal', label: 'Bridal & Gala', icon: '👑' },
  { id: 'spa', label: 'Body Spa & Rituals', icon: '🌿' },
  { id: 'men', label: 'Men’s Grooming', icon: '🎩' },
];

export const ServiceMenu: React.FC<ServiceMenuProps> = ({
  onOpenBooking,
  selectedServices,
  onToggleService,
  onViewServiceDetail,
  onBookDirectService,
  currency,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'duration'>('featured');
  const [genderFilter, setGenderFilter] = useState<'all' | 'women' | 'men'>('all');

  const filteredServices = useMemo(() => {
    return SALON_SERVICES.filter((service) => {
      // Category filter
      if (activeCategory !== 'all' && service.category !== activeCategory) {
        return false;
      }
      // Gender filter
      if (genderFilter !== 'all' && service.genderTarget && service.genderTarget !== 'all' && service.genderTarget !== genderFilter) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchName = service.name.toLowerCase().includes(query);
        const matchTag = service.tagline.toLowerCase().includes(query);
        const matchDesc = service.description.toLowerCase().includes(query);
        const matchIncludes = service.includes?.some(inc => inc.toLowerCase().includes(query));
        return matchName || matchTag || matchDesc || matchIncludes;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'duration') return a.durationMinutes - b.durationMinutes;
      // Default: featured first, then popular
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      if (a.popular && !b.popular) return -1;
      if (!a.popular && b.popular) return 1;
      return 0;
    });
  }, [activeCategory, searchQuery, sortBy, genderFilter]);

  const selectedIds = useMemo(() => new Set(selectedServices.map(s => s.id)), [selectedServices]);
  const totalPrice = useMemo(() => selectedServices.reduce((sum, s) => sum + s.price, 0), [selectedServices]);
  const totalMins = useMemo(() => selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0), [selectedServices]);

  return (
    <section id="services" className="relative py-24 bg-[#0D0E12] border-t border-[#1C1E26]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181922] border border-[#C8A27A]/30 text-[#E6CA85] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A27A]" />
            <span>The Service Atelier</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#FBF9F5] tracking-tight mb-4">
            Bespoke Treatments & <span className="italic text-gold-gradient font-normal">Couture Rituals</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A5A4B1] font-light leading-relaxed">
            Every session begins with a personalized consultation by our master artisans, using world-class botanical elixirs and clinical technology.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none justify-start md:justify-center mb-8">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer border ${
                  isActive
                    ? 'bg-gold-gradient text-[#0E0F12] border-transparent shadow-[0_0_20px_rgba(200,162,90,0.3)]'
                    : 'bg-[#15161D] text-[#B0AFBC] border-[#262833] hover:border-[#C8A27A]/40 hover:text-white'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filters & Search Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-[#13141B] p-3 sm:p-4 rounded-2xl border border-[#232530]">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C8B98]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treatments, balayage, HydraFacial..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#191A23] border border-[#2B2D3A] rounded-xl text-xs sm:text-sm text-[#F5F3ED] placeholder-[#767583] focus:outline-none focus:border-[#C8A27A] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C8B98] hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Gender and Sort Dropdowns */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* Gender Audience Pills */}
            <div className="flex items-center gap-1 bg-[#191A23] p-1 rounded-xl border border-[#2B2D3A]">
              <button
                onClick={() => setGenderFilter('all')}
                className={`px-3 py-1 text-xs rounded-lg transition-colors ${
                  genderFilter === 'all' ? 'bg-[#C8A27A] text-black font-semibold' : 'text-[#9A99A6] hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setGenderFilter('women')}
                className={`px-3 py-1 text-xs rounded-lg transition-colors ${
                  genderFilter === 'women' ? 'bg-[#C8A27A] text-black font-semibold' : 'text-[#9A99A6] hover:text-white'
                }`}
              >
                Women
              </button>
              <button
                onClick={() => setGenderFilter('men')}
                className={`px-3 py-1 text-xs rounded-lg transition-colors ${
                  genderFilter === 'men' ? 'bg-[#C8A27A] text-black font-semibold' : 'text-[#9A99A6] hover:text-white'
                }`}
              >
                Men
              </button>
            </div>

            {/* Sort Select */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort services"
                className="bg-[#191A23] border border-[#2B2D3A] text-xs text-[#E6CA85] py-2 pl-3 pr-8 rounded-xl focus:outline-none focus:border-[#C8A27A] cursor-pointer"
              >
                <option value="featured">Featured Curations</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration">Shortest Duration</option>
              </select>
            </div>
          </div>
        </div>

        {/* Services Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-[#13141B] rounded-2xl border border-[#232530]">
            <p className="text-base text-[#9A99A6] mb-2 font-serif">No bespoke services matched your search.</p>
            <p className="text-xs text-[#6A6975]">Try resetting your search query or selecting another category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setGenderFilter('all');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#20222C] text-[#E6CA85] text-xs font-semibold hover:bg-[#2A2C38] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredServices.map((service) => {
              const isSelected = selectedIds.has(service.id);
              return (
                <div
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl bg-[#13141B] border border-[#232530] hover:border-[#C8A27A]/60 transition-all duration-300 overflow-hidden hover:shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
                >
                  <div>
                    {/* Card Image Banner */}
                    <div className="relative h-56 w-full overflow-hidden bg-black/40">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-90"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#13141B] via-[#13141B]/20 to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                        {service.popular && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#C8A27A] text-black shadow-md">
                            Popular
                          </span>
                        )}
                        {service.featured && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#1A1C24]/90 text-[#E6CA85] border border-[#C8A27A]/40 backdrop-blur-sm">
                            Director Pick
                          </span>
                        )}
                      </div>

                      {/* Quick View Button */}
                      <button
                        onClick={() => onViewServiceDetail(service)}
                        className="absolute bottom-3 right-3 p-2 rounded-full bg-black/70 hover:bg-black text-white/90 hover:text-white transition-all backdrop-blur-sm border border-white/10"
                        title="View Full Treatment Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      {/* Duration & Category Line */}
                      <div className="flex items-center justify-between text-xs text-[#9B9AA8] mb-2">
                        <span className="uppercase tracking-widest font-semibold text-[#C8A27A]">
                          {service.category}
                        </span>
                        <div className="flex items-center gap-1 text-[#C8C7D2]">
                          <Clock className="w-3.5 h-3.5 text-[#C8A27A]" />
                          <span>{formatMinutesToDuration(service.durationMinutes)}</span>
                        </div>
                      </div>

                      {/* Service Title */}
                      <h3 className="text-xl font-serif font-semibold text-[#FAF7EE] group-hover:text-[#E6CA85] transition-colors mb-2 leading-snug">
                        {service.name}
                      </h3>

                      {/* Tagline */}
                      <p className="text-xs text-[#B5B4C2] font-light leading-relaxed line-clamp-2 mb-4">
                        {service.tagline}
                      </p>

                      {/* Inclusions Sneak Peek */}
                      {service.includes && (
                        <div className="space-y-1.5 mb-4">
                          {service.includes.slice(0, 2).map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-[11px] text-[#A09FA9]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A27A]/60" />
                              <span className="truncate">{item}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer: Price & Action Buttons */}
                  <div className="p-6 pt-0 border-t border-[#1C1E26] mt-2 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#8A8996] block">Experience</span>
                      <span className="text-xl font-serif font-bold text-gold-gradient">
                        {formatPrice(service.price, currency)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onToggleService(service)}
                        className={`p-2.5 rounded-xl border text-xs transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-[#1C2C22] border-[#4E9F6E] text-[#7DE2A6]'
                            : 'bg-[#191A23] border-[#2E303E] text-[#D1CFDC] hover:border-[#C8A27A] hover:text-[#E6CA85]'
                        }`}
                        title={isSelected ? 'Remove from your ritual' : 'Add to ritual selection'}
                      >
                        {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-wider">
                          {isSelected ? 'Added' : 'Select'}
                        </span>
                      </button>

                      <button
                        onClick={() => onBookDirectService(service)}
                        className="px-3.5 py-2.5 rounded-xl bg-gold-gradient text-[#0E0F12] text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Selected Services Sticky Tray (shows if 1 or more services selected) */}
        {selectedServices.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4">
            <div className="glass-card-gold rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 shadow-2xl animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center text-[#0F1014] font-bold">
                  {selectedServices.length}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#E6CA85] font-semibold">
                    {selectedServices.length} {selectedServices.length === 1 ? 'Ritual Selected' : 'Rituals Selected'}
                  </div>
                  <div className="text-xs text-[#A8A7B5] font-light">
                    Total: <span className="font-serif font-bold text-white text-sm">{formatPrice(totalPrice, currency)}</span> • ~{formatMinutesToDuration(totalMins)}
                  </div>
                </div>
              </div>

              <button
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-xl bg-gold-gradient text-[#0E0F12] text-xs font-bold tracking-widest uppercase hover:opacity-95 transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0"
              >
                <span>Proceed To Book</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
