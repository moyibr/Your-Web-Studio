// Portfolio data for DentalCraft Studio's one-page showcase.
// Each entry drives a card in the grid, the live-preview lightbox, and the
// details/pricing modal. Prices are in USD (international pricing); the
// `originalPrice`/`offerPrice` pair powers the "Launch Offer" strike-through
// pricing block.

export const TIERS = {
  essential: {
    label: 'Essential',
    blurb: 'A polished, config-driven marketing site — everything a clinic needs to look credible online and turn visitors into WhatsApp enquiries.',
    color: '#8B94A8', // slate
    glow: 'rgba(139,148,168,0.35)',
  },
  advanced: {
    label: 'Advanced',
    blurb: 'Everything in Essential, plus a transparent pricing table, a drag-to-compare before/after gallery, and a guided treatment-journey flow.',
    color: '#4FB6E8', // teal-blue
    glow: 'rgba(79,182,232,0.35)',
  },
  premium: {
    label: 'Premium',
    blurb: 'A real product: a Supabase-backed admin dashboard the clinic logs into themselves — edit services, doctors and gallery, and see every enquiry land in a live leads inbox. No developer needed after handover.',
    color: '#E8B44F', // gold
    glow: 'rgba(232,180,79,0.4)',
  },
};

export const WHATSAPP_NUMBER = '919625633168';

export function whatsappLink(projectName) {
  const msg = `Hi! I saw the "${projectName}" demo on DentalCraft Studio — I'd like a website like this for my clinic. Can we talk?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// Ordered cheapest → most expensive (Essential → Advanced → Premium) so the
// grid reads as a natural upgrade path during a cold call.
export const PROJECTS = [
  {
    id: 'bright-smiles',
    name: 'Bright Smiles Dental Studio',
    city: 'Noida, Uttar Pradesh',
    tier: 'essential',
    url: 'https://bright-smiles-dental-studio-mohdyakubiitjee-6587s-projects.vercel.app/',
    tagline: '"Gentle Care. Confident Smiles." — warm, family-friendly positioning.',
    screenshot: '/screenshots/bright-smiles.jpg',
    originalPrice: 299,
    offerPrice: 199,
    features: [
      'Full hero, about, services & doctors sections',
      'Drag-to-compare before/after smile gallery',
      'Patient testimonials & FAQ',
      'Photo gallery of the clinic',
      'Location & map section with clear directions',
      'Mobile-first, fast-loading, WhatsApp-ready',
    ],
  },
  {
    id: 'smile-mantra',
    name: 'Smile Mantra Dental Care',
    city: 'New Delhi',
    tier: 'essential',
    url: 'https://smile-mantra-dental-care-mohdyakubiitjee-6587s-projects.vercel.app/',
    tagline: '"Har Muskaan, Ek Kahaani." — a locally-flavoured, Hinglish brand voice.',
    screenshot: '/screenshots/smile-mantra.jpg',
    originalPrice: 299,
    offerPrice: 199,
    features: [
      'Full hero, about, services & doctors sections',
      'Drag-to-compare before/after smile gallery',
      'Patient testimonials & FAQ',
      'Photo gallery of the clinic',
      'Location & map section with clear directions',
      'Mobile-first, fast-loading, WhatsApp-ready',
    ],
  },
  {
    id: 'smile-care',
    name: 'Smile Care Dental Studio',
    city: 'Prayagraj, Uttar Pradesh',
    tier: 'essential',
    url: 'https://prayag-dental-clinic-mohdyakubiitjee-6587s-projects.vercel.app/',
    tagline: 'A calm, modern, no-nonsense clinic presence.',
    screenshot: '/screenshots/smile-care.jpg',
    originalPrice: 299,
    offerPrice: 199,
    features: [
      'Hero, about, services & doctors sections',
      'Patient testimonials & FAQ',
      'Photo gallery of the clinic',
      'Direct contact section — call or WhatsApp in one tap',
      'Mobile-first, fast-loading, built with TypeScript for reliability',
    ],
  },
  {
    id: 'aurum',
    name: 'Aurum Dental Studio',
    city: 'Mumbai, Maharashtra',
    tier: 'advanced',
    url: 'https://aurum-dental-studio-mohdyakubiitjee-6587s-projects.vercel.app/',
    tagline: '"Precision Dentistry. Elevated Experience." — a refined, editorial feel.',
    screenshot: '/screenshots/aurum.jpg',
    originalPrice: 599,
    offerPrice: 399,
    features: [
      'Cinematic hero with animated stats counters',
      'Guided treatment-journey walkthrough for nervous first-time patients',
      'Trust badges — hygiene, technology & transparency signals up top',
      'Transparent treatment pricing table built in',
      'Drag-to-compare before/after smile gallery',
      'One-tap WhatsApp appointment booking',
      'Doctor profiles, testimonials, FAQ & map/location section',
    ],
  },
  {
    id: 'cubbon',
    name: 'Cubbon Dental Studio',
    city: 'Bangalore, Karnataka',
    tier: 'advanced',
    url: 'https://banglore-dental-clinic-mohdyakubiitjee-6587s-projects.vercel.app/',
    tagline: '"Artful Dentistry, Warmly Delivered." — boutique, Indiranagar-cafe energy.',
    screenshot: '/screenshots/cubbon.jpg',
    originalPrice: 599,
    offerPrice: 399,
    features: [
      'Cinematic hero with animated stats counters',
      'Guided treatment-journey walkthrough for nervous first-time patients',
      'Trust badges — hygiene, technology & transparency signals up top',
      'Transparent treatment pricing table built in',
      'Drag-to-compare before/after smile gallery',
      'One-tap WhatsApp appointment booking',
      'Doctor profiles, testimonials, FAQ & map/location section',
    ],
  },
  {
    id: 'ridge',
    name: 'The Ridge Dental Studio',
    city: 'Mussoorie, Uttarakhand',
    tier: 'premium',
    url: 'https://ridge-dental-studio-i2o174ui4-mohdyakubiitjee-6587s-projects.vercel.app/',
    tagline: 'The flagship build — a full product, not just a website.',
    screenshot: '/screenshots/ridge.jpg',
    originalPrice: 1199,
    offerPrice: 799,
    features: [
      'Full public marketing site — hero, services, doctors, gallery, testimonials, FAQ',
      'Real, editable pricing table (per-treatment price shown live to visitors, in your currency)',
      'Drag-to-compare before/after smile gallery',
      'WhatsApp + in-site appointment booking that lands as a real lead',
      'Private, login-protected admin dashboard for the clinic owner',
      'Live enquiries/appointments inbox — see every lead the moment it comes in',
      'Edit services, doctors, gallery, testimonials, pricing & FAQ yourself — zero code, zero developer',
      'Supabase database — real backend, not a static site',
    ],
  },
  {
    id: 'bridge',
    name: 'Bridge Dental Clinic',
    city: 'Pune, Maharashtra',
    tier: 'advanced',
    url: 'https://bridge-dental-clinic-site.vercel.app/',
    tagline: '"Confident Smiles Start Here." — a warm, family-friendly practice with a full booking journey.',
    screenshot: '/screenshots/bridge.jpg',
    originalPrice: 719,
    offerPrice: 479,
    features: [
      'Cinematic hero with animated stats counters (years, patients, satisfaction)',
      'Full services grid — checkups, whitening, root canal, braces, implants, pediatric care',
      'Doctor/team profiles for the whole family-dentistry roster',
      '4-step guided booking-process walkthrough for nervous first-time patients',
      'Insurance & wellness partner trust strip',
      'Blogs & articles section to build ongoing SEO and credibility',
      'FAQ accordion & one-tap appointment booking CTA',
    ],
  },
];
