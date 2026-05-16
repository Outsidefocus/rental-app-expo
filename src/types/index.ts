// src/types/index.ts

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  isHost?: boolean;
  createdAt: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  type: 'apartment' | 'house' | 'villa' | 'cabin' | 'studio';
  price: number;
  location: {
    address: string;
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  images: string[];
  amenities: Amenity[];
  host: HostInfo;
  rating: number;
  reviewCount: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  isFavorite?: boolean;
}

export interface HostInfo {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  responseRate: number;
  joinedYear: number;
  totalProperties: number;
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  property?: Property;
  userId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  propertyId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface SearchFilters {
  location?: string;
  checkIn?: Date;
  checkOut?: Date;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: Property['type'];
  minRating?: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Navigation types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  FavoritesTab: undefined;
  BookingsTab: undefined;
  ProfileTab: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  PropertyDetail: { propertyId: string };
  BookingFlow: { propertyId: string };
  BookingConfirm: { bookingData: Partial<Booking> & { property: Property } };
  Search: { filters?: SearchFilters };
};
