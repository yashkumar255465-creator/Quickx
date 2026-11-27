import { CategoryConfig, ChatThread, ListingItem } from '../types/marketplace';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim().replace(/\/+$/, '') || '';

export const isBackendEnabled = (): boolean => Boolean(API_BASE_URL);

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL is not configured.');
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`Quickx API error (${res.status}): ${errText}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}

export interface PagedListingsResponse {
  items: ListingItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  categoryCounts: Record<string, number>;
}

export interface CreateListingPayload {
  categoryPage: string;
  subCategory: string;
  title: string;
  description: string;
  price: number;
  salaryTo?: number;
  salaryPeriod?: string;
  jobType?: string;
  brand?: string;
  year?: number;
  fuelType?: string;
  transmission?: string;
  kmsDriven?: string;
  owners?: string;
  condition?: string;
  size?: string;
  rentalDuration?: string;
  transmissionFuel?: string;
  verificationPermits?: string;
  seatingCapacity?: string;
  vehicleType?: string;
  batteryType?: string;
  petType?: string;
  petAgeGroup?: string;
  petHealth?: string;
  stateName: string;
  cityName: string;
  neighbourhood: string;
  sellerName: string;
  phoneNumber?: string;
  photos: string[];
}

export interface GroupedRentVehiclesResponse {
  buses: ListingItem[];
  cars: ListingItem[];
  autos: ListingItem[];
  totalCount: number;
  countsByCategory: Record<string, number>;
}

export interface CreateRentalBookingPayload {
  listingId: string;
  customerName: string;
  customerPhone: string;
  rentalMode: string;
  pickupDate: string;
  days: number;
  pickupLocation?: string;
}

export const quickxApi = {
  getListings: (params?: Record<string, string | number | undefined>) => {
    const qs = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== '') {
          qs.set(k, String(v));
        }
      });
    }
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return requestJson<PagedListingsResponse>(`/api/listings${suffix}`);
  },

  getGroupedRentVehicles: (params?: Record<string, string | number | undefined>) => {
    const qs = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== '') {
          qs.set(k, String(v));
        }
      });
    }
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return requestJson<GroupedRentVehiclesResponse>(`/api/rent-vehicles/grouped${suffix}`);
  },

  createRentalBooking: (payload: CreateRentalBookingPayload) =>
    requestJson<import('../types/marketplace').RentalBooking>('/api/rent-vehicles/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getRentalBookings: () =>
    requestJson<import('../types/marketplace').RentalBooking[]>('/api/rent-vehicles/bookings'),

  createListing: (payload: CreateListingPayload) =>
    requestJson<ListingItem>('/api/listings', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteListing: (id: string) =>
    requestJson<void>(`/api/listings/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  getCategories: () => requestJson<CategoryConfig[]>('/api/categories'),

  getWishlist: () =>
    requestJson<{ listingIds: string[]; items: ListingItem[] }>('/api/wishlist'),

  toggleWishlist: (listingId: string) =>
    requestJson<{ saved: boolean; listingIds: string[] }>(
      `/api/wishlist/${encodeURIComponent(listingId)}/toggle`,
      { method: 'POST' }
    ),

  getChatThreads: () => requestJson<ChatThread[]>('/api/chats'),

  startChat: (listingId: string, initialMessage?: string, offerAmount?: number) =>
    requestJson<ChatThread>('/api/chats/start', {
      method: 'POST',
      body: JSON.stringify({ listingId, initialMessage, offerAmount }),
    }),

  sendChatMessage: (listingId: string, text: string, offerAmount?: number) =>
    requestJson<ChatThread>(`/api/chats/${encodeURIComponent(listingId)}/messages`, {
      method: 'POST',
      body: JSON.stringify({ text, offerAmount }),
    }),

  uploadPhotos: async (files: File[]): Promise<string[]> => {
    if (!API_BASE_URL) {
      throw new Error('VITE_API_BASE_URL is not configured.');
    }
    const formData = new FormData();
    files.forEach((f) => formData.append('files', f));
    const res = await fetch(`${API_BASE_URL}/api/uploads/photos`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) {
      throw new Error(`Upload failed (${res.status})`);
    }
    const data = (await res.json()) as { urls: string[] };
    return data.urls.map((u) => (u.startsWith('http') ? u : `${API_BASE_URL}${u}`));
  },
};
