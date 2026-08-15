import React from 'react';
import { Sparkles, Wine, ShieldCheck, Wind, Coffee, Heart, Check } from 'lucide-react';

export const SalonExperience: React.FC = () => {
  const features = [
    {
      icon: <Wine className="w-6 h-6 text-[#E6CA85]" />,
      title: 'Private VIP Suites & Champagne Lounge',
      desc: 'Exclusive private chambers designed for total tranquility, featuring customized ambient acoustics, dimmable architectural lighting, and complimentary vintage champagne service.'
    },
    {
      icon: <Wind className="w-6 h-6 text-[#E6CA85]" />,
      title: 'Dyson Supersonic™ Acoustic Stations',
      desc: 'Engineered for zero heat damage and whisper-quiet operation, protecting the cortex of your hair while maintaining effortless conversation.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#E6CA85]" />,
      title: 'Kérastase & Augustinus Bader Formulations',
      desc: 'We exclusively partner with the world’s most acclaimed cosmetic houses to deliver clinical grade peptide infusions and botanical hair rituals.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#E6CA85]" />,
      title: 'Hospital-Grade Ultrasonic Sterilization',
      desc: 'All stainless steel and diamond hardware undergo medical-grade autoclaving and UV sterilization between every individual guest.'
    }
  ];

  return (
    <section id="experience" className="py-24 bg-[#0A0B0E] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-[#C8A27A]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#C8A27A]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Layout: Narrative & Image Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16171F] border border-[#C8A27A]/30 text-[#E6CA85] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A27A]" />
              <span>The G.P.Madhubani Signature</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#FAF7EE] tracking-tight mb-6 leading-tight">
              An Oasis of <span className="italic text-gold-gradient font-normal">Uncompromised Luxury</span>
            </h2>
            <p className="text-sm sm:text-base text-[#B0AFBC] font-light leading-relaxed mb-6">
              Far beyond a traditional salon visit, G.P.Madhubani is conceived as a sanctuary of sensory indulgence in Bihar. From the scent of custom white tea and cedarwood that greets you at our salon foyer to the zero-gravity shiatsu massage shampoo beds, every detail is engineered for your rejuvenation.
            </p>

            <div className="space-y-3">
              {[
                'Complimentary Valet Parking & Concierge Escort',
                'Zero-Gravity Japanese Head Spa Reclining Thrones',
                'Curated Organic Beverage Menu & High Tea Selection',
                'Private Dressing & Veil Prep Suites for Bridal Parties'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-[#D8D7E2]">
                  <div className="w-5 h-5 rounded-full bg-[#C8A27A]/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#E6CA85]" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Luxury Imagery collage */}
          <div className="relative">
            <div className="relative h-96 sm:h-[460px] rounded-3xl overflow-hidden border border-[#2B2D3B] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury Salon Spa Experience"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0D0E13]/85 backdrop-blur-md border border-[#C8A27A]/30">
                <p className="text-xs text-[#E6CA85] uppercase tracking-widest font-semibold mb-1">
                  Private VIP Chamber 01
                </p>
                <p className="text-xs text-[#D1CFDB] font-light">
                  "The most serene beauty experience in the city. Total privacy paired with master craftsmanship."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-6 border border-[#232530] hover:border-[#C8A27A]/40 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1B1D26] flex items-center justify-center mb-4 border border-[#2D2F3E] group-hover:border-[#C8A27A] transition-colors">
                {f.icon}
              </div>
              <h3 className="text-base font-serif font-semibold text-white mb-2">
                {f.title}
              </h3>
              <p className="text-xs text-[#9B9AA8] font-light leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
