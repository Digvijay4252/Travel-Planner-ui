export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface User {
  _id?: string;
  name: string;
  email: string;
  createdAt?: string;
}

export interface Trip {
  _id: string;
  destination: string;
  startDate: string;
  endDate: string;
  numberOfTravelers: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  coverImage?: string;
}

export type TripPayload = Omit<Trip, '_id'>;

export interface Activity {
  time?: string;
  title: string;
  description?: string;
  category: 'sightseeing' | 'food' | 'travel' | 'accommodation' | 'other';
  location?: string;
}

export interface ItineraryDay {
  _id?: string;
  tripId: string;
  day: number;
  date: string;
  activities: Activity[];
}

export interface Expense {
  _id?: string;
  tripId: string;
  category: 'flight' | 'accommodation' | 'food' | 'activities' | 'transport' | 'other';
  title: string;
  amount: number;
  currency?: string;
  date?: string;
  paidBy?: string;
  notes?: string;
}

export interface ExpenseSummary {
  totalAmount: number;
  costPerPerson: number;
  categoryBreakdown: Record<string, number>;
}
