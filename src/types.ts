export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'pizza' | 'burger' | 'pasta' | 'coffee' | 'mocktails' | 'chinese' | 'all';
  price?: string;
  image: string;
  tag?: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  source: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'view' | 'food' | 'ambience' | 'celebration';
}

export interface FeatureItem {
  id: string;
  iconName: 'stadium' | 'balcony' | 'food' | 'pricing';
  title: string;
  description: string;
}

export interface ReservationData {
  name: string;
  phone: string;
  email?: string;
  guests: number;
  date: string;
  time: string;
  occasion: string;
  specialRequest: string;
}
