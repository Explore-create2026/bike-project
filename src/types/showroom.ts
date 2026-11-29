export type BrandName =
  | 'Royal Enfield'
  | 'Honda'
  | 'Yamaha'
  | 'Hero'
  | 'Bajaj'
  | 'TVS'
  | 'KTM'
  | 'Suzuki'
  | 'Jawa'
  | 'Triumph';

export type BikeCategory =
  | 'Cruiser'
  | 'Sport'
  | 'Naked'
  | 'Adventure'
  | 'Commuter'
  | 'Scooter';

export type FuelType = 'Petrol' | 'Electric';

export type AvailabilityStatus = 'Available' | 'Reserved' | 'Sold';

export type EnquiryStatus = 'New' | 'Contacted' | 'Test Ride Scheduled' | 'Closed';

export interface Bike {
  id: string;
  brand: BrandName;
  model: string;
  year: number;
  registrationYear: number;
  price: number;
  kmDriven: number;
  engineCc: number;
  transmission: string;
  fuelType: FuelType;
  ownership: '1st Owner' | '2nd Owner' | '3rd Owner';
  registrationCity: string;
  location: string;
  condition: string;
  category: BikeCategory;
  color: string;
  image: string;
  galleryImages?: string[];
  featured: boolean;
  status: AvailabilityStatus;
  overview: string;
  highlights: string[];
  isDemo: boolean;
}

export interface Enquiry {
  id: string;
  customerName: string;
  mobileNumber: string;
  interestedBikeId: string;
  interestedBikeName: string;
  preferredContactTime: string;
  message: string;
  createdAt: string;
  status: EnquiryStatus;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  metric: string;
}

export interface ShowroomSettings {
  businessName: string;
  locationShort: string;
  locationFull: string;
  whatsappNumber: string;
  phoneDisplay: string;
  emailDisplay: string;
  businessHours: string;
  instagramHandle: string;
  facebookHandle: string;
}

export interface DemoTestimonial {
  id: string;
  customerName: string;
  locality: string;
  bikePurchased: string;
  outcome: string;
  quote: string;
}
