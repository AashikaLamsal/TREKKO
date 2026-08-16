
import { Trek, HiddenGem } from '../types';

const API_URL = 'http://localhost:5001/api';

export const fetchTreks = async (): Promise<Trek[]> => {
    try {
        const response = await fetch(`${API_URL}/treks`);
        if (!response.ok) throw new Error('Failed to fetch treks');
        const data = await response.json();
        // Since backend returned an object { treks, total, page, limit }
        return data.treks || [];
    } catch (error) {
        console.error('Error fetching treks:', error);
        alert('❌ Connection Error: Ensure backend is running.');
        return [];
    }
};

export const fetchGems = async (): Promise<HiddenGem[]> => {
    try {
        const response = await fetch(`${API_URL}/gems`);
        if (!response.ok) throw new Error('Failed to fetch gems');
        return await response.json();
    } catch (error) {
        console.error('Error fetching gems:', error);
        alert('❌ Error fetching community gems.');
        return [];
    }
};

// --- Trip Planner (Itinerary) Functions ---
// These help sync our plan with the backend server

export const fetchItinerary = async (userId: number): Promise<Trek[]> => {
    try {
        const response = await fetch(`${API_URL}/itinerary/${userId}`);
        if (!response.ok) throw new Error('Failed to fetch itinerary');
        return await response.json();
    } catch (error) {
        console.error('Error fetching itinerary:', error);
        return [];
    }
};

export const saveItinerary = async (userId: number, itinerary: Trek[]): Promise<boolean> => {
    try {
        const response = await fetch(`${API_URL}/itinerary/${userId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(itinerary),
        });
        return response.ok;
    } catch (error) {
        console.error('Error saving itinerary:', error);
        return false;
    }
};

export const saveItineraryPlan = async (userId: number, trekId: string, planData: any[]): Promise<boolean> => {
    try {
        const response = await fetch(`${API_URL}/itinerary/save-plan`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId, trekId, planData }),
        });
        return response.ok;
    } catch (error) {
        console.error('Error saving itinerary plan:', error);
        return false;
    }
};

export interface GuidePorter {
    id: number;
    name: string;
    role: 'Guide' | 'Porter' | string;
    experience_years?: number;
    language?: string;
    phone?: string;
    history?: string[];
    story?: string;
    specialties?: string[];
    rating?: number;
    photo?: string;
}

export interface BookingPayload {
    trekId: string;
    userId: string;
    staffId: number;
    bookingDate: string;
    endDate?: string;
    groupSize?: number;
    totalPrice?: number;
    explorerEmail: string;
    staffName: string;
    trekName: string;
}

export interface ResourceData {
    gear: Array<{ id: number; category: string; items: string[] }>;
    permits: {
        foreigners: Array<{ name: string; requirement: string; fee: string }>;
        nepali: Array<{ name: string; requirement: string; fee: string }>;
    };
}

export const fetchGuidesPorters = async (): Promise<GuidePorter[]> => {
    try {
        const response = await fetch(`${API_URL}/guides-porters`);
        if (!response.ok) throw new Error('Failed to fetch guides and porters');
        return await response.json();
    } catch (error) {
        console.error('Error fetching guides and porters:', error);
        return [];
    }
};

export interface HotelBookingPayload {
    userId: string;
    fullName: string;
    email: string;
    location: string;
    checkIn: string;
    checkOut: string;
    guests: string;
    type: string;
    specialRequests: string;
}

export const createBooking = async (payload: BookingPayload): Promise<{ success: boolean; message?: string; bookingId?: number }> => {
    try {
        const response = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data: { success: boolean; message?: string; bookingId?: number } = await response.json();
        if (!response.ok) {
            return { success: false, message: data?.message || 'Booking failed' };
        }

        return data;
    } catch (error) {
        console.error('Error creating booking:', error);
        alert('❌ Network Error: Could not reach Trekko server.');
        return { success: false, message: 'Network error while creating booking' };
    }
};

export const createHotelBooking = async (payload: HotelBookingPayload): Promise<{ success: boolean; message?: string; bookingId?: number }> => {
    try {
        const response = await fetch(`${API_URL}/bookings/hotel-bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (!response.ok) {
            return { success: false, message: data?.error || 'Lodge booking failed' };
        }

        return data;
    } catch (error) {
        console.error('Error creating lodge booking:', error);
        alert('❌ Error: Server connection failed while booking lodge.');
        return { success: false, message: 'Network error while creating lodge booking' };
    }
};

export const fetchResources = async (): Promise<ResourceData | null> => {
    try {
        const response = await fetch(`${API_URL}/resources`);
        if (!response.ok) throw new Error('Failed to fetch resources');
        return await response.json();
    } catch (error) {
        console.error('Error fetching resources:', error);
        return null;
    }
};

export const fetchHotels = async (): Promise<any[]> => {
    try {
        const response = await fetch(`${API_URL}/admin/hotels`);
        if (!response.ok) throw new Error('Failed to fetch hotels');
        return await response.json();
    } catch (error) {
        console.error('Error fetching hotels:', error);
        return [];
    }
};
