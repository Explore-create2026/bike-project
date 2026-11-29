import type {ShowroomSettings, WhyChooseItem} from '../types/showroom';

/**
 * CONFIGURABLE SHOWROOM PLACEHOLDERS
 * Replace these sample values before deploying to production for R & L Consultancy.
 * All initial values are clearly marked as demonstration placeholders.
 */
export const DEFAULT_SHOWROOM_SETTINGS: ShowroomSettings = {
  businessName: 'R & L Consultancy',
  locationShort: 'BTM Layout, Bengaluru',
  locationFull: 'BTM Layout, Bengaluru, Karnataka, India',
  // Placeholder WhatsApp number (country code + 10-digit placeholder).
  // Replace with the showroom owner's verified WhatsApp Business number.
  whatsappNumber: '910000000000',
  phoneDisplay: '+91 00000 00000 (Placeholder)',
  emailDisplay: 'showroom@rlconsultancy-demo.example',
  businessHours: 'Mon – Sun: 10:00 AM – 8:00 PM (Sample Hours)',
  instagramHandle: '@rlconsultancy.demo',
  facebookHandle: 'R & L Consultancy Bengaluru (Demo)',
};

export const HERO_SHOWROOM_IMAGE =
  '/src/assets/images/hero_showroom_motorcycles_1795955820258.jpg';

export const CATEGORY_STUDIO_IMAGES = {
  Cruiser: '/src/assets/images/bike_classic_cruiser_1795955820146.jpg',
  Sport: '/src/assets/images/bike_supersport_fairing_1795955820854.jpg',
  Naked: '/src/assets/images/bike_street_naked_1795955820172.jpg',
  Adventure: '/src/assets/images/bike_adventure_tourer_1795955822299.jpg',
  Commuter: '/src/assets/images/bike_urban_commuter_1795955823502.jpg',
  Scooter: '/src/assets/images/bike_urban_commuter_1795955823502.jpg',
} as const;

export const DEFAULT_WHY_CHOOSE: WhyChooseItem[] = [
  {
    id: 'wc-1',
    title: 'Quality Checked Bikes',
    metric: 'Multi-Point Demo Inspection',
    description:
      'Every pre-owned motorcycle in our BTM Layout showroom undergoes mechanical, electrical, brake, and chassis verification before display.',
  },
  {
    id: 'wc-2',
    title: 'Transparent Pricing',
    metric: 'Clear On-Display Figures',
    description:
      'Straightforward Indian Rupee pricing with documented ownership history and registration particulars—no hidden showroom surprises.',
  },
  {
    id: 'wc-3',
    title: 'Multiple Brand Options',
    metric: '10 Leading Indian Brands',
    description:
      'Compare Royal Enfield cruisers, Honda & Hero commuters, Yamaha & KTM sport machines, Bajaj, TVS, Suzuki, Jawa, and Triumph under one roof.',
  },
  {
    id: 'wc-4',
    title: 'Easy Enquiry Process',
    metric: 'Direct WhatsApp & Test Rides',
    description:
      'Reserve a showroom visit or schedule a test ride in BTM Layout directly via WhatsApp or our quick enquiry form in under a minute.',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatKM(km: number): string {
  return `${new Intl.NumberFormat('en-IN').format(km)} km`;
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string {
  const sanitized = whatsappNumber.replace(/\D/g, '') || '910000000000';
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

export function buildBikeWhatsAppMessage(params: {
  brand: string;
  model: string;
  year: number;
  id: string;
  price: number;
}): string {
  return `Hello R & L Consultancy (BTM Layout, Bengaluru), I am enquiring about the demo listing: ${params.year} ${params.brand} ${params.model} (ID: ${params.id}) listed at ${formatINR(params.price)}. Please share availability and test-ride details.`;
}
