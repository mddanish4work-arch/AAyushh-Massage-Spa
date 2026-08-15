import { GoogleGenAI } from '@google/genai';
import { SALON_SERVICES } from '../data/salonData';

export interface AIConsultationRequest {
  hairType?: string;
  faceShape?: string;
  skinType?: string;
  concerns?: string;
  occasion?: string;
  desiredVibe?: string;
  gender?: string;
}

export interface AIConsultationResult {
  headline: string;
  recommendedServiceIds: string[];
  stylingAdvice: string;
  skincareRitual: string;
  maintenanceTip: string;
  curatedAddon: string;
}

export async function getAISalonRecommendation(input: AIConsultationRequest): Promise<AIConsultationResult> {
  const apiKey = (import.meta as unknown as { env: Record<string, string> }).env?.VITE_GEMINI_API_KEY || 
                 (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : '');

  const availableServices = SALON_SERVICES.map(s => ({
    id: s.id,
    name: s.name,
    category: s.category,
    tagline: s.tagline,
    price: s.price
  }));

  const prompt = `
You are the Haute Couture Salon & Aesthetic Director at "Élixir Deluxe Salon & Spa", a world-class luxury salon in Paris and New York.
A high-profile client is requesting an exclusive, bespoke beauty & grooming consultation.

Client Profile:
- Gender / Target: ${input.gender || 'Not specified'}
- Hair Type / Texture: ${input.hairType || 'Normal / Wavy'}
- Face Shape: ${input.faceShape || 'Oval / Soft Angular'}
- Skin Type & Barrier: ${input.skinType || 'Combination / Sensitive'}
- Primary Concerns & Goals: ${input.concerns || 'Boost radiance, refine hair texture, look immaculate'}
- Upcoming Occasion: ${input.occasion || 'Red Carpet / Everyday Luxury'}
- Desired Aesthetic / Vibe: ${input.desiredVibe || 'Effortless Parisian Chic'}

Available Salon Services:
${JSON.stringify(availableServices, null, 2)}

Provide a luxurious, tailored recommendation response strictly in valid JSON format with these exact keys:
{
  "headline": "A poetic, ultra-luxury headline summarizing their bespoke ritual (max 12 words)",
  "recommendedServiceIds": ["array of 2 to 3 exact service IDs from the provided list"],
  "stylingAdvice": "Specific professional hair styling advice tailored to face shape and hair texture (2-3 sentences)",
  "skincareRitual": "Bespoke facial or skincare advice tailored to skin type (2-3 sentences)",
  "maintenanceTip": "High-end at-home hair & skin maintenance tip (1-2 sentences)",
  "curatedAddon": "A VIP add-on suggestion like Private Champagne Suite or Japanese Scalp Scrub and why it complements them"
}

Ensure the tone is sophisticated, prestigious, attentive, and expert. Return only the valid JSON.
`;

  try {
    if (apiKey) {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text) as AIConsultationResult;
        if (parsed.recommendedServiceIds && parsed.recommendedServiceIds.length > 0) {
          return parsed;
        }
      }
    }
  } catch (error) {
    console.warn('Gemini API consultation error, generating intelligent luxury fallback:', error);
  }

  // Graceful rule-based fallback based on user inputs
  return generateCuratedFallback(input);
}

function generateCuratedFallback(input: AIConsultationRequest): AIConsultationResult {
  const occasion = (input.occasion || '').toLowerCase();
  const hair = (input.hairType || '').toLowerCase();
  const concerns = (input.concerns || '').toLowerCase();
  const gender = (input.gender || '').toLowerCase();

  if (occasion.includes('wedding') || occasion.includes('bride') || occasion.includes('gala')) {
    return {
      headline: 'The Grand Gala Couture: Ethereal Radiance & Haute Hair Architecture',
      recommendedServiceIds: ['bridal-royal-couture-suite', 'skin-24k-gold-imperial', 'nails-deluxe-apres-gel-x'],
      stylingAdvice: `To harmonize with your ${input.faceShape || 'facial'} structure, we recommend cascading sculpted waves with subtle volume at the crown to draw attention to your cheekbones.`,
      skincareRitual: 'Our 24K Pure Gold Firming Facial will infuse hyaluronic peptides and micro-current lifting 48 hours prior to guarantee flawless, camera-ready luminosity.',
      maintenanceTip: 'Sleep on pure mulberry silk pillowcases and mist with botanical rosewater hydration twice daily.',
      curatedAddon: 'VIP Private Suite & Champagne Welcome to indulge in uninterrupted pre-event tranquility.'
    };
  }

  if (gender === 'men' || concerns.includes('beard') || concerns.includes('grooming')) {
    return {
      headline: 'The Executive Prestige: Sharp Architectural Fade & Botanical Revival',
      recommendedServiceIds: ['men-executive-hair-beard', 'men-scalp-charcoal-detox', 'skin-hydra-diamond-glow'],
      stylingAdvice: `A tailored scissor-over-comb crop with clean low-taper contours will sharpen your jawline while maintaining distinguished texture.`,
      skincareRitual: 'HydraFacial deep extraction combined with volcanic charcoal clarifying wash clears urban pollutants and softens facial hair follicles.',
      maintenanceTip: 'Apply 3 drops of cold-pressed argan beard elixir immediately after hot morning showers.',
      curatedAddon: 'Botanical Japanese Scalp Detox Scrub for ultimate tension release.'
    };
  }

  if (hair.includes('frizz') || hair.includes('dry') || concerns.includes('damage') || concerns.includes('blonde')) {
    return {
      headline: 'Bespoke Luminescence: Dimensional French Gloss & Caviar Reconstruction',
      recommendedServiceIds: ['hair-couture-balayage', 'hair-botanical-chronologiste', 'skin-dermaplaning-glass-skin'],
      stylingAdvice: 'Hand-painted micro-balayage ribbons seamlessly illuminate your features while preserving the structural integrity of every strand.',
      skincareRitual: 'Dermaplaning paired with cryo-globes creates an ultra-smooth glass canvas that maximizes natural light reflection.',
      maintenanceTip: 'Incorporate bond-building leave-in peptide treatments once weekly with lukewarm rinses.',
      curatedAddon: 'VIP Private Suite & Champagne Welcome for a restorative luxury afternoon.'
    };
  }

  return {
    headline: 'Haute Signature Harmony: Sculptural Cut & Imperial Gold Glow',
    recommendedServiceIds: ['hair-bespoke-cut-styling', 'skin-hydra-diamond-glow', 'nails-russian-manicure-couture'],
    stylingAdvice: `A precision silhouette cut with soft interior layering will amplify natural movement and beautifully frame your ${input.faceShape || 'facial contours'}.`,
    skincareRitual: 'HydraFacial Deluxe Platinum restores deep cellular moisture while erasing fatigue with patented vortex lymphatic drainage.',
    maintenanceTip: 'Use a nourishing hair oil on damp ends and apply broad-spectrum mineral peptide SPF each morning.',
    curatedAddon: 'Botanical Japanese Scalp Detox Scrub for sensory relaxation.'
  };
}
