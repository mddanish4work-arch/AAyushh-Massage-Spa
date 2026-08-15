import { SalonService, Specialist, VipAddon, LookbookItem, Testimonial } from '../types/salon';

export const SALON_SERVICES: SalonService[] = [
  // HAIR SERVICES
  {
    id: 'hair-couture-balayage',
    name: 'French Balayage & Gloss Ritual',
    category: 'hair',
    tagline: 'Signature dimensional hand-painted highlights with high-shine gloss',
    description: 'Custom sun-kissed dimension tailored to your skin undertone. Includes bond-building Olaplex treatment, customized French gloss, and Dyson Supersonic blowout styling.',
    price: 240,
    durationMinutes: 150,
    popular: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=80',
    includes: ['Consultation & Color Analysis', 'Hand-Painted Balayage Technique', 'Olaplex No. 1 & 2 Treatment', 'Toning Glaze', 'Blowout & Style'],
    recommendedProducts: ['Kérastase Blond Absolu', 'Oribe Gold Lust Oil'],
    genderTarget: 'women',
  },
  {
    id: 'hair-bespoke-cut-styling',
    name: 'Haute Coiffure Cut & Scalp Therapy',
    category: 'hair',
    tagline: 'Precision sculptural cut with botanical Japanese head spa wash',
    description: 'Architectural haircut customized for your facial structure, preceded by a relaxing 15-minute botanical scalp exfoliation and deep conditioning steam bath.',
    price: 110,
    durationMinutes: 75,
    popular: true,
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80',
    includes: ['Personalized Hair Assessment', 'Micro-mist Steam Therapy', 'Precision Scissor & Razor Cut', 'Silk Press / Voluminous Blowout'],
    recommendedProducts: ['Shu Uemura Essence Absolue', 'Kérastase Nutritive 8H Magic Night Serum'],
    genderTarget: 'all',
  },
  {
    id: 'hair-keratin-silk-infusion',
    name: 'Liquid Silk Keratin Infusion',
    category: 'hair',
    tagline: 'Formaldehyde-free smoothing & anti-frizz diamond treatment',
    description: 'Restores coarse and frizzy hair into glass-like, humidity-proof strands for up to 5 months without sacrificing natural volume.',
    price: 280,
    durationMinutes: 180,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    includes: ['Purifying Clarifying Wash', 'Infrared Nano-Mist Infusion', 'Keratin Seal Lock', 'Take-Home Sulfate Free Serum'],
    genderTarget: 'all',
  },
  {
    id: 'hair-botanical-chronologiste',
    name: 'Kérastase Caviar Scalp & Hair Detox',
    category: 'hair',
    tagline: 'Ultimate anti-aging rejuvenating ritual with mimetic caviar pearls',
    description: 'A multi-sensory journey combining crushed mimetic caviar beads and hyaluronic acid to instantly regenerate scalp vitality and hair softness.',
    price: 150,
    durationMinutes: 60,
    featured: true,
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80',
    includes: ['Scalp Micro-Peeling', 'Caviar Pearl Massage', 'Aromatherapeutic Steaming', 'High-Gloss Finish'],
    genderTarget: 'all',
  },
  {
    id: 'hair-volumetric-extensions',
    name: 'Invisible Nano-Bead Hair Extensions',
    category: 'hair',
    tagline: 'Seamless 100% Remy Slavic hair integration for volume & length',
    description: 'Weightless, undetectable nano-links offering supreme comfort and 360-degree styling versatility. Matched flawlessly to hair texture.',
    price: 420,
    durationMinutes: 210,
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80',
    includes: ['Custom Shade Matching', 'Slavic Hair Wefts 100g', 'Nano Bead Micro Placement', 'Blending Cut & Styling'],
    genderTarget: 'women',
  },

  // SKINCARE & FACIALS
  {
    id: 'skin-hydra-diamond-glow',
    name: 'HydraFacial Deluxe Platinum Glow',
    category: 'skin',
    tagline: 'Vortex-fusion medical grade extraction & deep hyaluronic infusion',
    description: 'Patented 6-step clinical aesthetic ritual. Gentle resurfacing, painless pore extractions, LED red light collagen synthesis, and tailored peptide booster.',
    price: 195,
    durationMinutes: 60,
    popular: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    includes: ['Lymphatic Drainage Detox', 'Salicylic & Glycolic Exfoliation', 'Vortex Suction Cleanse', 'Targeted Britenol/DermaBuilder Booster', 'NASA-grade LED Light Therapy'],
    genderTarget: 'all',
  },
  {
    id: 'skin-24k-gold-imperial',
    name: 'Imperial 24K Pure Gold Firming Facial',
    category: 'skin',
    tagline: 'Pure Japanese 24-karat gold leaf mask for instant radiance & lift',
    description: 'Ancient royal beauty secret meets modern biotechnology. Gold micro-particles stimulate cellular renewal, decrease inflammation, and provide unmistakable luminescent glow.',
    price: 260,
    durationMinutes: 75,
    featured: true,
    image: 'https://images.unsplash.com/photo-1512290900672-1f5076eb423f?auto=format&fit=crop&w=900&q=80',
    includes: ['Double Enzymatic Cleansing', 'Microcurrent Contour Sculpting', 'Pure 24k Gold Leaf Sheet Application', 'Rose Quartz Gua Sha Infusion', 'Silk Peptide Elixir'],
    genderTarget: 'all',
  },
  {
    id: 'skin-dermaplaning-glass-skin',
    name: 'Glass Skin Dermaplaning & Cryo Lift',
    category: 'skin',
    tagline: 'Surgical-grade epidermal scraping & sub-zero cryotherapy',
    description: 'Removes dead skin cells and peach fuzz to reveal an ultra-smooth glass-like canvas. Finished with cryo-sticks to minimize pores and tighten facial muscles.',
    price: 165,
    durationMinutes: 60,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80',
    includes: ['Gentle AHA Cleanse', 'Precision Dermaplaning', 'Soothing Oxygen Mist', 'Sub-Zero Cryo-Globes Massage', 'Hyaluronic Sheet Mask'],
    genderTarget: 'all',
  },
  {
    id: 'skin-oxygen-rejuvenation',
    name: 'Intraceuticals Hyperbaric Oxygen Facial',
    category: 'skin',
    tagline: 'Hollywood red carpet oxygen pressure infusion with low-weight HA',
    description: 'Delivers hyperbaric oxygen combined with vitamins A, C, E and green tea antioxidants to instantly plump fine lines and restore youthful hydration.',
    price: 185,
    durationMinutes: 50,
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80',
    includes: ['Ultrasonic Exfoliation', 'Hyperbaric Oxygen Spray', 'Bio-Cellulose Lifting Mask', 'Eye & Lip Contour Treatment'],
    genderTarget: 'all',
  },

  // NAIL COUTURE & SPA
  {
    id: 'nails-russian-manicure-couture',
    name: 'Russian E-File Haute Manicure',
    category: 'nails',
    tagline: 'Flawless dry cuticle alignment with Japanese structured gel',
    description: 'Precision diamond e-file hardware technique for unmatched clean cuticle line. Finished with rubber base strengthening and high-end Japanese gel polish lasting 4+ weeks.',
    price: 85,
    durationMinutes: 75,
    popular: true,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
    includes: ['Diamond Bit Cuticle Alignment', 'Nail Architecture Structuring', 'Japanese LED Gel Polish', 'Botanical Cuticle Elixir', 'Heated Hand Massage'],
    genderTarget: 'all',
  },
  {
    id: 'nails-deluxe-apres-gel-x',
    name: 'Aprés Gel-X Architectural Extensions & Art',
    category: 'nails',
    tagline: 'Damage-free soft-gel extensions with bespoke hand-painted artwork',
    description: 'Full-cover soft gel tips tailored to your natural nail curve. Includes chrome mirror finish, ombré glazed donut, or bespoke micro-nail art.',
    price: 130,
    durationMinutes: 90,
    featured: true,
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80',
    includes: ['Gel-X Tip Custom Sizing', 'Aesthetic Shape Sculpting', 'Bespoke Nail Art & Chrome Glaze', 'Collagen Hand Treatment'],
    genderTarget: 'women',
  },
  {
    id: 'nails-royal-rose-pedicure',
    name: 'Royal Rose Quartz Spa Pedicure',
    category: 'nails',
    tagline: 'Warm milk & Bulgarian rose bath with volcanic hot stone massage',
    description: 'Relax in our massaging zero-gravity throne. Includes sea salt scrub, callus velvet smoothing, paraffin thermal bootie wrap, and 20-minute hot stone leg therapy.',
    price: 95,
    durationMinutes: 60,
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80',
    includes: ['Organic Rose Petal Foot Bath', 'E-File Heel Refining', 'Aromatherapeutic Scrub', 'Warm Paraffin Wax', 'Hot Stone Calf Massage'],
    genderTarget: 'all',
  },

  // BRIDAL & OCCASIONS
  {
    id: 'bridal-royal-couture-suite',
    name: 'Imperial Bridal Couture Experience',
    category: 'bridal',
    tagline: 'Master bridal hair, HD airbrush makeup & private champagne suite',
    description: 'The crowning bridal luxury. Includes preliminary trial session, wedding day airbrush makeup with mink lashes, bespoke veil placement, and dedicated VIP dressing suite with butler service.',
    price: 650,
    durationMinutes: 240,
    featured: true,
    popular: true,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    includes: ['Pre-Wedding Consultation & Hair/Makeup Trial', 'HD Water-Resistant Airbrush Makeup', 'Bespoke Bridal Updo or Waves', 'Dressing & Jewelry Setting Concierge', 'Luxury Touch-Up Survival Kit'],
    genderTarget: 'women',
  },
  {
    id: 'bridal-groom-regal-prep',
    name: 'Regal Groom & Best Man Grooming Ritual',
    category: 'bridal',
    tagline: 'Executive hair sculpting, beard alignment & revitalizing facial',
    description: 'Pre-wedding day grooming package including steam facial, hot lather straight razor beard sculpting, scalp tension release, and hand detailing.',
    price: 180,
    durationMinutes: 90,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80',
    includes: ['Signature Haircut & Beard Shaping', 'Express Hydra-Glow Facial', 'Hot Towel Treatment', 'Gentleman Manicure & Hand Care'],
    genderTarget: 'men',
  },
  {
    id: 'bridal-red-carpet-glam',
    name: 'Red Carpet Gala & Reception Glamour',
    category: 'bridal',
    tagline: 'Camera-ready celebrity makeup and Hollywood waves',
    description: 'Flawless long-wear makeup sculpted for flash photography, combined with signature cascading Hollywood waves or an ultra-sleek high ponytail.',
    price: 210,
    durationMinutes: 100,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
    includes: ['Skin Prep with Augustinus Bader Rich Cream', 'Customized False Lashes', 'Contour & Glow Strobe', 'Hollywood Waves Styling'],
    genderTarget: 'women',
  },

  // SPA & BODY WELLNESS
  {
    id: 'spa-swedish-aromatherapy',
    name: 'Élixir Signature Aromatherapy Massage',
    category: 'spa',
    tagline: 'Warm organic botanical oils with pressure-point muscle release',
    description: 'Tailored tension-melting full body ritual using custom essential oil blends (lavender, bergamot, and sandalwood) and hot herbal compresses.',
    price: 160,
    durationMinutes: 75,
    popular: true,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    includes: ['Custom Essential Oil Consultation', 'Deep Tissue / Swedish Fusion', 'Hot Herbal Compresses', 'Scalp & Temple Acupressure'],
    genderTarget: 'all',
  },
  {
    id: 'spa-moroccan-gold-hammam',
    name: 'Moroccan Black Soap Hammam & Body Polish',
    category: 'spa',
    tagline: 'Traditional eucalyptus steam, Kessa glove exfoliation & Argan wrap',
    description: 'Deep pore detoxifying steam ritual using authentic black olive soap, vigorous whole-body Kessa glove exfoliation, and pure organic warm argan oil drench.',
    price: 220,
    durationMinutes: 90,
    featured: true,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    includes: ['Private Steam Sanctuary', 'Organic Savon Noir Application', 'Whole Body Kessa Exfoliation', 'Warm Rhassoul Clay Mask', 'Warm Argan Hydration'],
    genderTarget: 'all',
  },

  // MEN'S GROOMING LOUNGE
  {
    id: 'men-executive-hair-beard',
    name: 'The Executive Gentleman Signature Cut & Shave',
    category: 'men',
    tagline: 'Tailored scissor cut, straight razor fade & hot towel shave',
    description: 'The pinnacle of men’s grooming. Precision haircut, bespoke beard shaping with eucalyptus hot towels, straight razor detailing, and cold marble stone tone.',
    price: 95,
    durationMinutes: 60,
    popular: true,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80',
    includes: ['Consultation & Scissor/Clipper Fade', 'Eucalyptus Steamed Towel Shave', 'Beard Conditioning Oil Infusion', 'Energizing Tea Tree Scalp Massage'],
    genderTarget: 'men',
  },
  {
    id: 'men-scalp-charcoal-detox',
    name: 'Men’s Charcoal Scalp & Facial Detox',
    category: 'men',
    tagline: 'Activated charcoal clarifying wash with high-frequency beard treatment',
    description: 'Purifies clogged pores, reduces ingrown hairs, and eliminates scalp product buildup. Finished with high-frequency wand to stimulate healthy follicle growth.',
    price: 120,
    durationMinutes: 50,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
    includes: ['Volcanic Charcoal Scalp Scrub', 'High-Frequency Follicle Stimulation', 'Pore Cleansing Clay Mask', 'Cooling Mint Eye Refresh'],
    genderTarget: 'men',
  }
];

export const SALON_SPECIALISTS: Specialist[] = [
  {
    id: 'spec-julien',
    name: 'Julien Moreau',
    role: 'Creative Director & Master Balayage Artist',
    tier: 'Creative Director',
    rating: 4.98,
    reviewsCount: 312,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    specialties: ['French Balayage', 'Editorial Hair Couture', 'Color Transformations', 'Slavic Extensions'],
    experienceYears: 14,
    bio: 'Trained at the prestigious L’Académie de Paris, Julien has styled runways at Milan and Paris Fashion Weeks. Renowned for natural lived-in dimensional blondes and seamless color blending.'
  },
  {
    id: 'spec-valentina',
    name: 'Dr. Valentina Rossi',
    role: 'Lead Medical Aesthetician & Skin Alchemist',
    tier: 'Senior Aesthetician',
    rating: 5.0,
    reviewsCount: 284,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    specialties: ['HydraFacial Platinum', '24K Gold Lift', 'Dermaplaning', 'Anti-Aging Peptides'],
    experienceYears: 11,
    bio: 'Specializing in non-invasive clinical facial rejuvenation, Valentina customizes botanical serum cocktails tailored to individual skin barrier biology.'
  },
  {
    id: 'spec-marcus',
    name: 'Marcus Vance',
    role: 'Head of Men’s Grooming & Master Barber',
    tier: 'Master Stylist',
    rating: 4.95,
    reviewsCount: 198,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    specialties: ['Executive Scissor Cuts', 'Straight Razor Hot Shaves', 'Beard Architecture', 'Scalp Health'],
    experienceYears: 12,
    bio: 'Former head barber at Savile Row London, Marcus elevates traditional barbering with modern precision grooming and therapeutic facial techniques.'
  },
  {
    id: 'spec-sophie',
    name: 'Sophie Laurent',
    role: 'Master Bridal Stylist & Celebrity Hair Artist',
    tier: 'Lead Colorist',
    rating: 4.99,
    reviewsCount: 245,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    specialties: ['Haute Bridal Updos', 'Hollywood Glamour Waves', 'Airbrush Makeup', 'Veil Styling'],
    experienceYears: 9,
    bio: 'Sophie creates timeless bridal elegance that radiates under natural sunlight and camera flashes alike. Trusted by celebrity brides across Europe and North America.'
  },
  {
    id: 'spec-any',
    name: 'Any Available Master Specialist',
    role: 'Optimal Scheduling & Earliest Availability',
    tier: 'Master Stylist',
    rating: 4.96,
    reviewsCount: 1200,
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
    specialties: ['All Salon Services', 'Priority Access', 'Comprehensive Care'],
    experienceYears: 8,
    bio: 'We will assign the highest-rated available specialist perfectly matched to your selected luxury treatment.'
  }
];

export const VIP_ADDONS: VipAddon[] = [
  {
    id: 'addon-champagne-suite',
    name: 'VIP Private Suite & Champagne Welcome',
    description: 'Chilled Moët & Chandon flute, gourmet macaron platter, and isolated VIP sanctuary suite with ambient music.',
    price: 45,
    durationMinutes: 0,
    iconName: 'Wine'
  },
  {
    id: 'addon-japanese-scalp-massage',
    name: 'Botanical Japanese Scalp Detox Scrub',
    description: 'Extends your wash with sea-salt peppermint scalp scrub and 15-minute Shiatsu pressure point massage.',
    price: 35,
    durationMinutes: 15,
    iconName: 'Sparkles'
  },
  {
    id: 'addon-collagen-eye-pad',
    name: '24K Gold Cryo Eye Mask & Lip Plump',
    description: 'Cooling peptide collagen eye patches and nourishing honey lip mask during your service.',
    price: 25,
    durationMinutes: 0,
    iconName: 'Eye'
  },
  {
    id: 'addon-takehome-care',
    name: 'Bespoke Take-Home Hair & Skin Elixir Kit',
    description: 'Custom travel-size shampoo, mask and serum blended specifically for your appointment outcome.',
    price: 65,
    durationMinutes: 0,
    iconName: 'Gift'
  }
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Champagne Honey Balayage',
    category: 'Hair Couture',
    stylistName: 'Julien Moreau',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=80',
    description: 'Lived-in sun-drenched balayage with face-framing money piece and glossy milk-tea toner.',
    serviceId: 'hair-couture-balayage'
  },
  {
    id: 'lb-2',
    title: 'Dewy Glass Skin Facial Glow',
    category: 'Skincare',
    stylistName: 'Dr. Valentina Rossi',
    image: 'https://images.unsplash.com/photo-1512290900672-1f5076eb423f?auto=format&fit=crop&w=900&q=80',
    description: 'Post HydraFacial & 24K Gold mask result showcasing luminous skin elasticity.',
    serviceId: 'skin-24k-gold-imperial'
  },
  {
    id: 'lb-3',
    title: 'Regal Bridal Romance',
    category: 'Bridal',
    stylistName: 'Sophie Laurent',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    description: 'Timeless soft-textured chignon paired with radiant soft-glam bridal makeup.',
    serviceId: 'bridal-royal-couture-suite'
  },
  {
    id: 'lb-4',
    title: 'Architectural Executive Fade',
    category: 'Men’s Grooming',
    stylistName: 'Marcus Vance',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80',
    description: 'Razor-sharp low taper fade with perfectly sculpted and conditioned beard line.',
    serviceId: 'men-executive-hair-beard'
  },
  {
    id: 'lb-5',
    title: 'Haute Chrome Gel-X Sculpting',
    category: 'Nail Art',
    stylistName: 'Sophie Laurent',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80',
    description: 'Almond shaped soft gel extensions with pearlescent chrome mirror finish.',
    serviceId: 'nails-deluxe-apres-gel-x'
  },
  {
    id: 'lb-6',
    title: 'Sleek Botanical Silk Press',
    category: 'Hair Couture',
    stylistName: 'Julien Moreau',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    description: 'High-movement mirror gloss blowout infused with Kérastase caviar elixir.',
    serviceId: 'hair-keratin-silk-infusion'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    clientName: 'Eleanor Sterling-Hayes',
    role: 'Fashion Editor & Patron',
    rating: 5,
    comment: 'Élixir is in a realm of its own. Julien’s balayage technique gave me the exact ethereal blonde I have chased for years in London and Paris. The champagne VIP suite was breathtaking.',
    date: '3 days ago',
    serviceReceived: 'French Balayage & Gloss Ritual',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-2',
    clientName: 'Alexander Sinclair',
    role: 'Managing Director',
    rating: 5,
    comment: 'Marcus provides the finest gentleman’s grooming in the city. The hot towel straight razor shave followed by the scalp massage is an absolute ritual before every board meeting.',
    date: '1 week ago',
    serviceReceived: 'The Executive Gentleman Signature Cut',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-3',
    clientName: 'Natasha Kapoor',
    role: 'Bride & Creative Director',
    rating: 5,
    comment: 'Sophie and the bridal team treated my mother and me like queens on my wedding day. The makeup lasted over 14 hours through dancing without a single touch-up required. Pure perfection!',
    date: '2 weeks ago',
    serviceReceived: 'Imperial Bridal Couture Experience',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  }
];

export const SALON_INFO = {
  name: 'G.P.Madhubani',
  fullName: 'G.P.Madhubani Deluxe Salon & Spa',
  tagline: 'Haute Coiffure, Aesthetic Dermatology & Bespoke Rejuvenation Atelier',
  address: 'Government Polytechnic, Madhubani, Araria Sangram, Jhanjharpur',
  locality: 'Tulapatganj',
  pincode: '847109',
  district: 'Madhubani',
  state: 'Bihar',
  fullAddress: 'Government Polytechnic, Madhubani, Araria Sangram, Jhanjharpur, Tulapatganj, Pin- 847109, Bihar',
  phone: '06273291201',
  formattedPhone: '06273-291201',
  whatsapp: '916273291201',
  email: 'govpolytechnicmdb@gmail.com',
  facebookHandle: '@ GP Madhubani , Bihar',
  facebookUrl: 'https://www.facebook.com/search/top?q=GP%20Madhubani%20Bihar',
  twitterHandle: '@ GP Madhubani , Bihar',
  twitterUrl: 'https://twitter.com/search?q=GP%20Madhubani%20Bihar',
  hours: [
    { days: 'Monday – Friday', time: '09:00 AM – 08:30 PM' },
    { days: 'Saturday', time: '08:30 AM – 08:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 06:00 PM' }
  ],
  amenities: [
    { title: 'Private VIP Suites', desc: 'Isolated personal styling chambers with private soundscapes and custom lighting' },
    { title: 'Complimentary Bar & Tea Atelier', desc: 'Moët & Chandon, Nespresso reserve, and organic herbal infusions' },
    { title: 'Dyson & Kérastase Technology', desc: 'State-of-the-art scalp sensors and ultrasonic micro-steam systems' },
    { title: 'Valet & Concierge Escort', desc: 'Dedicated campus parking and reserved concierge booking assistance' }
  ]
};
