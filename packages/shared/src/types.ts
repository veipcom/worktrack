export type UUID = string & { readonly __brand: 'uuid' };

export interface User {
  id: UUID;
  email: string;
  name: string;
  avatarUrl?: string | null;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
}

export interface Trip {
  id: UUID;
  ownerId: UUID;
  title: string;
  description?: string | null;
  startDate: string; // ISO date
  endDate: string; // ISO date
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
}

export interface TripMember {
  tripId: UUID;
  userId: UUID;
  role: 'owner' | 'editor' | 'viewer';
}

export interface LocationPoint {
  lat: number;
  lng: number;
}

export interface ItineraryItem {
  id: UUID;
  tripId: UUID;
  date: string; // ISO date
  title: string;
  notes?: string | null;
  location?: LocationPoint | null;
}

export interface ApiError {
  message: string;
  code: string;
}
