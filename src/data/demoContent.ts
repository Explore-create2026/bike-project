import type {BrandName, DemoTestimonial, Enquiry} from '../types/showroom';

export interface BrandMeta {
  name: BrandName;
  tagline: string;
  origin: string;
  shortCode: string;
}

export const BRANDS_LIST: BrandMeta[] = [
  {name: 'Royal Enfield', tagline: '350cc–411cc Cruisers & Tourers', origin: 'Chennai, India', shortCode: 'RE'},
  {name: 'Honda', tagline: 'Refined Commuters & Scooters', origin: 'Japanese Heritage', shortCode: 'HN'},
  {name: 'Yamaha', tagline: 'Supersport & VVA Streetfighters', origin: 'Precision Racing', shortCode: 'YM'},
  {name: 'Hero', tagline: 'Dependable Urban Commuters', origin: 'New Delhi, India', shortCode: 'HR'},
  {name: 'Bajaj', tagline: 'Pulsar & Dominar Performance', origin: 'Pune, India', shortCode: 'BJ'},
  {name: 'TVS', tagline: 'Apache Racing & Smart Commuters', origin: 'Hosur, India', shortCode: 'TV'},
  {name: 'KTM', tagline: 'Ready to Race Street Nakeds', origin: 'Austrian Engineering', shortCode: 'KT'},
  {name: 'Suzuki', tagline: 'Gixxer Sport & Access Scooters', origin: 'Hamamatsu Tech', shortCode: 'SZ'},
  {name: 'Jawa', tagline: 'Modern Classic Roadsters', origin: 'Classic Legends', shortCode: 'JW'},
  {name: 'Triumph', tagline: '400cc British Roadsters & Scramblers', origin: 'Hinckley Heritage', shortCode: 'TR'},
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Explore available motorcycles',
    description:
      'Browse our curated inventory by brand, engine size, price bracket, or riding style from the comfort of home.',
  },
  {
    step: '02',
    title: 'Select your preferred bike',
    description:
      'Inspect complete odometer readings, ownership history, sample registration codes, and mechanical highlights.',
  },
  {
    step: '03',
    title: 'Contact our showroom',
    description:
      'Send an instant WhatsApp message or submit an enquiry form with your preferred callback time.',
  },
  {
    step: '04',
    title: 'Schedule a test ride',
    description:
      'Visit Bike World at Auto Hub Road, Demo City to inspect the motorcycle in person and take a supervised test ride.',
  },
  {
    step: '05',
    title: 'Complete your purchase',
    description:
      'Finish transparent documentation and ownership transfer assistance, and ride away with confidence.',
  },
];

export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    id: 'test-1',
    customerName: 'Karthik Rao (Sample Profile)',
    locality: 'North Sector, Demo City',
    bikePurchased: '2022 Royal Enfield Classic 350',
    outcome: 'Inspected at Bike World & ridden 4,500 km trouble-free',
    quote:
      'I wanted a clean J-series Classic 350 without dealer guesswork. The team showed every service note upfront, arranged a morning test ride around Auto Hub Road, and completed the transfer smoothly.',
  },
  {
    id: 'test-2',
    customerName: 'Meghana Nair (Sample Profile)',
    locality: 'Central Avenue, Demo City',
    bikePurchased: '2022 Honda Activa 6G',
    outcome: 'Same-day showroom inspection & clear paperwork',
    quote:
      'Buying a pre-owned scooter for my daily commute felt straightforward here. Pricing was transparent from the first WhatsApp message, and the vehicle matched every specification listed.',
  },
  {
    id: 'test-3',
    customerName: 'Arjun Deshmukh (Sample Profile)',
    locality: 'East Park, Demo City',
    bikePurchased: '2023 Yamaha MT-15',
    outcome: 'Upgraded within budget with verified demo registration',
    quote:
      'Compared three 150–200cc naked bikes side by side at Bike World. Having multiple Indian brands ready for comparison saved me weeks of searching classifieds.',
  },
];

export const INITIAL_DEMO_ENQUIRIES: Enquiry[] = [
  {
    id: 'ENQ-1041',
    customerName: 'Siddharth Menon (Demo)',
    mobileNumber: '9800001122',
    interestedBikeId: 'BW-RE-001',
    interestedBikeName: '2022 Royal Enfield Classic 350',
    preferredContactTime: 'Morning (10 AM – 1 PM)',
    message: 'Interested in checking the Classic 350 this Saturday morning at the Auto Hub Road showroom.',
    createdAt: '2026-11-28T09:15:00.000Z',
    status: 'New',
  },
  {
    id: 'ENQ-1042',
    customerName: 'Priya Krishnan (Demo)',
    mobileNumber: '9800003344',
    interestedBikeId: 'BW-YM-012',
    interestedBikeName: '2023 Yamaha MT-15',
    preferredContactTime: 'Evening (4 PM – 8 PM)',
    message: 'Could you confirm if the demo registration documents are ready for transfer?',
    createdAt: '2026-11-27T14:40:00.000Z',
    status: 'Contacted',
  },
  {
    id: 'ENQ-1043',
    customerName: 'Vikram Shetty (Demo)',
    mobileNumber: '9800005566',
    interestedBikeId: 'BW-KT-028',
    interestedBikeName: '2022 KTM Duke 250',
    preferredContactTime: 'Afternoon (1 PM – 4 PM)',
    message: 'Looking to book a test ride for the Duke 250 tomorrow afternoon.',
    createdAt: '2026-11-26T11:20:00.000Z',
    status: 'Test Ride Scheduled',
  },
];
