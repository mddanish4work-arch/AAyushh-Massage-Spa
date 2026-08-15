export type ServiceCategory = 
  | 'all'
  | 'hair'
  | 'skin'
  | 'nails'
  | 'bridal'
  | 'spa'
  | 'men';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  tagline: string;
  description: string;
  price: number;
  durationMinutes: number;
  popular?: boolean;
  featured?: boolean;
  image: string;
  includes: string[];
  recommendedProducts?: string[];
  genderTarget?: 'all' | 'women' | 'men';
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  tier: 'Creative Director' | 'Master Stylist' | 'Senior Aesthetician' | 'Lead Colorist';
  rating: number;
  reviewsCount: number;
  avatar: string;
  specialties: string[];
  experienceYears: number;
  bio: string;
}

export interface VipAddon {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  iconName: string;
}

export interface BookingDetails {
  id: string;
  services: SalonService[];
  specialistId: string;
  specialistName: string;
  date: string;
  timeSlot: string;
  addons: VipAddon[];
  client: {
    fullName: string;
    email: string;
    phone: string;
    notes?: string;
    beveragePreference?: string;
  };
  totalAmount: number;
  totalDurationMinutes: number;
  createdAt: string;
  status: 'confirmed' | 'rescheduled' | 'cancelled';
}

export interface LookbookItem {
  id: string;
  title: string;
  category: string;
  stylistName: string;
  image: string;
  description: string;
  serviceId?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  serviceReceived: string;
  avatar: string;
}
