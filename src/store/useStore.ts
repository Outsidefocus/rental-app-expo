// src/store/useStore.ts
import { create } from 'zustand';
import { User, Property, Booking, SearchFilters } from '../types';
import { MOCK_USER, MOCK_BOOKINGS, MOCK_PROPERTIES } from '../constants/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

interface AppState {
  favorites: string[];
  bookings: Booking[];
  searchFilters: SearchFilters;
  isDarkMode: boolean;
  toggleFavorite: (propertyId: string) => void;
  setFilters: (filters: SearchFilters) => void;
  clearFilters: () => void;
  addBooking: (booking: Booking) => void;
  toggleDarkMode: () => void;
  isFavorite: (propertyId: string) => boolean;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  token: null,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200));
    if (email && password.length >= 6) {
      set({
        user: MOCK_USER,
        isAuthenticated: true,
        token: 'mock-jwt-token-xyz',
        isLoading: false,
      });
      return true;
    }
    set({ isLoading: false });
    return false;
  },

  register: async (name: string, email: string, password: string) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1500));
    const newUser: User = {
      id: 'new-user-' + Date.now(),
      name,
      email,
      createdAt: new Date().toISOString(),
    };
    set({
      user: newUser,
      isAuthenticated: true,
      token: 'mock-jwt-token-new',
      isLoading: false,
    });
    return true;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, token: null });
  },

  updateProfile: (data: Partial<User>) => {
    set(state => ({
      user: state.user ? { ...state.user, ...data } : null,
    }));
  },
}));

export const useAppStore = create<AppState>((set, get) => ({
  favorites: ['1', '3', '6'],
  bookings: MOCK_BOOKINGS,
  searchFilters: {},
  isDarkMode: true,

  toggleFavorite: (propertyId: string) => {
    set(state => ({
      favorites: state.favorites.includes(propertyId)
        ? state.favorites.filter(id => id !== propertyId)
        : [...state.favorites, propertyId],
    }));
  },

  isFavorite: (propertyId: string) => {
    return get().favorites.includes(propertyId);
  },

  setFilters: (filters: SearchFilters) => {
    set({ searchFilters: filters });
  },

  clearFilters: () => {
    set({ searchFilters: {} });
  },

  addBooking: (booking: Booking) => {
    set(state => ({ bookings: [booking, ...state.bookings] }));
  },

  toggleDarkMode: () => {
    set(state => ({ isDarkMode: !state.isDarkMode }));
  },
}));
