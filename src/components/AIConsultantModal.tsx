import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  Check, 
  Calendar, 
  Crown, 
  HelpCircle, 
  Loader2, 
  HeartHandshake,
  Lightbulb
} from 'lucide-react';
import { SalonService } from '../types/salon';
import { SALON_SERVICES } from '../data/salonData';
import { getAISalonRecommendation, AIConsultationRequest, AIConsultationResult } from '../services/aiStylist';
import { formatPrice } from '../utils/formatters';

interface AIConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyRecommendations: (services: SalonService[]) => void;
  currency: string;
}

export const AIConsultantModal: React.FC<AIConsultantModalProps> = ({
  isOpen,
  onClose,
  onApplyRecommendations,
  currency,
}) => {
  const [formData, setFormData] = useState<AIConsultationRequest>({
    gender: 'women',
    occasion: 'Everyday Parisian Chic',
    faceShape: 'Oval',
    hairType: 'Wavy & Color-Treated',
    skinType: 'Combination & Dehydrated',
    concerns: 'Restore radiance, reduce frizz, and elevate styling definition',
    desiredVibe: 'Effortless Haute Luxury'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIConsultationResult | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await getAISalonRecommendation(formData);
      setResult(response);
    } catch (error) {
      console.error('AI error:', error);
    } finally {
      setLoading(false);
    }
  };

  const recommendedServices = result
    ? SALON_SERVICES.filter(s => result.recommendedServiceIds.includes(s.id))
    : [];

  const handleBookAll = () => {
    if (recommendedServices.length > 0) {
      onApplyRecommendations(recommendedServices);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />

      <div className="relative w-full max-w-3xl bg-[#111319] border border-[#2B2D3C] rounded-2xl sm:rounded-3xl shadow-2xl z-10 my-6 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#202230] bg-[#151722] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1A1813] border border-[#C8A27A]/50 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#E6CA85]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-semibold text-white">
                Ayush AI Haute Consultation
              </h3>
              <p className="text-[11px] text-[#A09FA9] uppercase tracking-widest font-medium">
                Personalized Aesthetic & Coiffure Intelligence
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

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {!result ? (
            <form onSubmit={handleGenerate} className="space-y-5">
              <div className="text-center max-w-lg mx-auto mb-6">
                <h4 className="text-xl font-serif text-white font-semibold mb-1">
                  Discover Your Tailored Salon Ritual
                </h4>
                <p className="text-xs text-[#9E9DAA] font-light">
                  Our AI director analyzes facial geometry, hair morphology, and skin barrier requirements to design your bespoke appointment.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Occasion */}
                <div>
                  <label className="text-[11px] uppercase font-bold tracking-wider text-[#C8A27A] block mb-1.5">
                    Target Occasion / Goal
                  </label>
                  <select
                    value={formData.occasion}
                    onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                    className="w-full p-2.5 bg-[#171822] border border-[#2A2C3A] rounded-xl text-xs text-white focus:outline-none focus:border-[#C8A27A]"
                  >
                    <option value="Everyday Parisian Chic">Everyday Parisian Chic & Maintenance</option>
                    <option value="Wedding / Bridal Gala">Grand Wedding & Bridal Gala</option>
                    <option value="Red Carpet & Black Tie Event">Red Carpet / Black Tie Event</option>
                    <option value="Post-Travel & Urban Detox">Post-Flight & Urban Pollution Reset</option>
                    <option value="Executive Boardroom Prep">Executive Boardroom & Grooming</option>
                    <option value="Seasonal Hair & Skin Renewal">Seasonal Hair & Skin Transformation</option>
                  </select>
                </div>

                {/* Face Shape */}
                <div>
                  <label className="text-[11px] uppercase font-bold tracking-wider text-[#C8A27A] block mb-1.5">
                    Face Shape & Geometry
                  </label>
                  <select
                    value={formData.faceShape}
                    onChange={(e) => setFormData({ ...formData, faceShape: e.target.value })}
                    className="w-full p-2.5 bg-[#171822] border border-[#2A2C3A] rounded-xl text-xs text-white focus:outline-none focus:border-[#C8A27A]"
                  >
                    <option value="Oval">Oval (Balanced proportions)</option>
                    <option value="Heart / Diamond">Heart / Diamond (High cheekbones, tapered jaw)</option>
                    <option value="Square / Angular">Square / Angular (Defined jawline)</option>
                    <option value="Round">Round (Soft curved contours)</option>
                    <option value="Oblong / Long">Oblong / Rectangular</option>
                  </select>
                </div>

                {/* Hair Texture */}
                <div>
                  <label className="text-[11px] uppercase font-bold tracking-wider text-[#C8A27A] block mb-1.5">
                    Hair Type & Texture
                  </label>
                  <select
                    value={formData.hairType}
                    onChange={(e) => setFormData({ ...formData, hairType: e.target.value })}
                    className="w-full p-2.5 bg-[#171822] border border-[#2A2C3A] rounded-xl text-xs text-white focus:outline-none focus:border-[#C8A27A]"
                  >
                    <option value="Fine & Limp (Needs volume)">Fine & Limp (Needs volume & lift)</option>
                    <option value="Wavy & Color-Treated">Wavy & Color-Treated (Frizz prone)</option>
                    <option value="Thick & Coarse">Thick, Coarse & Difficult to manage</option>
                    <option value="Bleached / Balayage Blonde">Bleached / Blonde / Bond-compromised</option>
                    <option value="Curly & Textured (Type 3/4)">Curly & Textured (Needs moisture)</option>
                    <option value="Men's Short / Tapered Fade">Men's Short / Tapered Fade</option>
                  </select>
                </div>

                {/* Skin Type */}
                <div>
                  <label className="text-[11px] uppercase font-bold tracking-wider text-[#C8A27A] block mb-1.5">
                    Skin Profile & Barrier
                  </label>
                  <select
                    value={formData.skinType}
                    onChange={(e) => setFormData({ ...formData, skinType: e.target.value })}
                    className="w-full p-2.5 bg-[#171822] border border-[#2A2C3A] rounded-xl text-xs text-white focus:outline-none focus:border-[#C8A27A]"
                  >
                    <option value="Combination & Dehydrated">Combination & Dehydrated</option>
                    <option value="Sensitive, Reactive & Redness-Prone">Sensitive & Reactive</option>
                    <option value="Mature & Seeking Collagen Firming">Mature & Seeking Collagen Firming</option>
                    <option value="Oily & Prone to Congested Pores">Oily & Prone to Congestion</option>
                    <option value="Dull & Lacking Luminous Glow">Dull & Lacking Radiance</option>
                  </select>
                </div>

                {/* Primary Goals */}
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase font-bold tracking-wider text-[#C8A27A] block mb-1.5">
                    Primary Goals & Desired Outcome
                  </label>
                  <input
                    type="text"
                    value={formData.concerns}
                    onChange={(e) => setFormData({ ...formData, concerns: e.target.value })}
                    placeholder="e.g. Glowing glass skin, sun-kissed natural balayage, sculptured jawline..."
                    className="w-full p-2.5 bg-[#171822] border border-[#2A2C3A] rounded-xl text-xs text-white focus:outline-none focus:border-[#C8A27A]"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-gold-gradient text-[#0F1014] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase hover:opacity-95 shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Synthesizing Bespoke Formula...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Bespoke Aesthetic Plan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Results View */
            <div className="space-y-6">
              {/* Headline Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1E1B15] to-[#14151D] border border-[#C8A27A]/50 text-center">
                <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#E6CA85] font-bold mb-1">
                  <Crown className="w-3.5 h-3.5" />
                  <span>Curated For Your Profile</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  "{result.headline}"
                </h4>
              </div>

              {/* Consultation Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#161720] border border-[#262836] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8A27A]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Hair Sculpture & Contour</span>
                  </div>
                  <p className="text-xs text-[#CBC9D4] leading-relaxed font-light">
                    {result.stylingAdvice}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#161720] border border-[#262836] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8A27A]">
                    <Crown className="w-3.5 h-3.5" />
                    <span>Aesthetic Skincare Protocol</span>
                  </div>
                  <p className="text-xs text-[#CBC9D4] leading-relaxed font-light">
                    {result.skincareRitual}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#161720] border border-[#262836] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8A27A]">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>At-Home Maintenance</span>
                  </div>
                  <p className="text-xs text-[#CBC9D4] leading-relaxed font-light">
                    {result.maintenanceTip}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#161720] border border-[#262836] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8A27A]">
                    <HeartHandshake className="w-3.5 h-3.5" />
                    <span>Recommended VIP Add-on</span>
                  </div>
                  <p className="text-xs text-[#CBC9D4] leading-relaxed font-light">
                    {result.curatedAddon}
                  </p>
                </div>
              </div>

              {/* Recommended Services Cards */}
              <div>
                <h5 className="text-xs uppercase font-bold tracking-widest text-[#E6CA85] mb-3">
                  Prescribed Treatment Services ({recommendedServices.length})
                </h5>
                <div className="space-y-2.5">
                  {recommendedServices.map((service) => (
                    <div
                      key={service.id}
                      className="p-3.5 rounded-xl bg-[#171822] border border-[#282A38] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={service.image}
                          alt={service.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <h6 className="text-xs sm:text-sm font-semibold text-white">{service.name}</h6>
                          <p className="text-[11px] text-[#9A99A8] line-clamp-1">{service.tagline}</p>
                        </div>
                      </div>
                      <span className="text-sm font-serif font-bold text-gold-gradient shrink-0">
                        {formatPrice(service.price, currency)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => setResult(null)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#191A23] border border-[#2C2E3B] text-xs font-semibold text-[#A09FA9] hover:text-white"
                >
                  Adjust Parameters
                </button>

                <button
                  onClick={handleBookAll}
                  className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-gold-gradient text-[#0F1014] text-xs font-bold tracking-widest uppercase hover:opacity-95 shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book All Recommended Treatments</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
