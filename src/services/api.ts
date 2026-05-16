// src/services/api.ts
import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { Property, Booking, User, AuthTokens, SearchFilters } from '../types';
import { MOCK_PROPERTIES, MOCK_BOOKINGS, MOCK_USER, MOCK_REVIEWS } from '../constants/mockData';

const BASE_URL = 'https://api.staylux.com/v1'; // Replace with real backend URL

class ApiService {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      headers: { 'Content-Type': 'application/json' },
    });

    // Request interceptor — attach JWT
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        if (this.token) {
          config.headers.Authorization = `Bearer ${this.token}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    // Response interceptor — handle 401
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      async (error) => {
        if (error.response?.status === 401) {
          this.token = null;
          // Could trigger logout here
        }
        return Promise.reject(error);
      }
    );
  }

  setToken(token: string | null) {
    this.token = token;
  }

  // ─── Auth ───────────────────────────────────────────────────
  async login(email: string, password: string): Promise<{ user: User; tokens: AuthTokens }> {
    // Mock implementation
    await this.delay(1000);
    return {
      user: MOCK_USER,
      tokens: { accessToken: 'mock-access-token', refreshToken: 'mock-refresh-token' },
    };
    // Real: return (await this.client.post('/auth/login', { email, password })).data;
  }

  async register(name: string, email: string, password: string): Promise<{ user: User; tokens: AuthTokens }> {
    await this.delay(1200);
    return {
      user: { ...MOCK_USER, name, email },
      tokens: { accessToken: 'mock-access-token', refreshToken: 'mock-refresh-token' },
    };
    // Real: return (await this.client.post('/auth/register', { name, email, password })).data;
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    await this.delay(800);
    return { message: 'Password reset email sent' };
  }

  // ─── Properties ─────────────────────────────────────────────
  async getProperties(filters?: SearchFilters): Promise<Property[]> {
    await this.delay(600);
    let results = [...MOCK_PROPERTIES];
    if (filters?.minPrice) results = results.filter(p => p.price >= filters.minPrice!);
    if (filters?.maxPrice) results = results.filter(p => p.price <= filters.maxPrice!);
    if (filters?.propertyType) results = results.filter(p => p.type === filters.propertyType);
    if (filters?.minRating) results = results.filter(p => p.rating >= filters.minRating!);
    if (filters?.location) {
      const loc = filters.location.toLowerCase();
      results = results.filter(p =>
        p.location.city.toLowerCase().includes(loc) ||
        p.location.country.toLowerCase().includes(loc)
      );
    }
    return results;
    // Real: return (await this.client.get('/properties', { params: filters })).data;
  }

  async getProperty(id: string): Promise<Property> {
    await this.delay(400);
    const property = MOCK_PROPERTIES.find(p => p.id === id);
    if (!property) throw new Error('Property not found');
    return property;
    // Real: return (await this.client.get(`/properties/${id}`)).data;
  }

  async getFeaturedProperties(): Promise<Property[]> {
    await this.delay(500);
    return MOCK_PROPERTIES.filter(p => ['1', '4', '6'].includes(p.id));
  }

  async getPropertyReviews(propertyId: string) {
    await this.delay(400);
    return MOCK_REVIEWS.filter(r => r.propertyId === propertyId);
  }

  // ─── Bookings ────────────────────────────────────────────────
  async createBooking(data: Omit<Booking, 'id' | 'createdAt' | 'status'>): Promise<Booking> {
    await this.delay(1000);
    const booking: Booking = {
      ...data,
      id: 'b' + Date.now(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    return booking;
    // Real: return (await this.client.post('/bookings', data)).data;
  }

  async getUserBookings(): Promise<Booking[]> {
    await this.delay(600);
    return MOCK_BOOKINGS;
    // Real: return (await this.client.get('/user/bookings')).data;
  }

  async cancelBooking(bookingId: string): Promise<Booking> {
    await this.delay(600);
    const booking = MOCK_BOOKINGS.find(b => b.id === bookingId);
    if (!booking) throw new Error('Booking not found');
    return { ...booking, status: 'cancelled' };
  }

  // ─── User ────────────────────────────────────────────────────
  async getUserProfile(): Promise<User> {
    await this.delay(400);
    return MOCK_USER;
    // Real: return (await this.client.get('/user/profile')).data;
  }

  async updateUserProfile(data: Partial<User>): Promise<User> {
    await this.delay(800);
    return { ...MOCK_USER, ...data };
    // Real: return (await this.client.patch('/user/profile', data)).data;
  }

  // ─── Host ────────────────────────────────────────────────────
  async createProperty(data: Omit<Property, 'id' | 'rating' | 'reviewCount'>): Promise<Property> {
    await this.delay(1500);
    return {
      ...data,
      id: 'p' + Date.now(),
      rating: 0,
      reviewCount: 0,
    };
  }

  async getHostProperties(): Promise<Property[]> {
    await this.delay(500);
    return MOCK_PROPERTIES.slice(0, 2);
  }

  // Utility
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const api = new ApiService();
export default api;
