
import { Trek, HiddenGem } from '../types';

const API_URL = 'http://localhost:5001/api';

export const fetchTreks = async (): Promise<Trek[]> => {
    try {
        const response = await fetch(`${API_URL}/treks`);
        if (!response.ok) throw new Error('Failed to fetch treks');
        return await response.json();
    } catch (error) {
        console.error('Error fetching treks:', error);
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
        return [];
    }
};

// --- Trip Planner (Itinerary) Functions ---
// These help sync our plan with the backend server

export const fetchItinerary = async (): Promise<Trek[]> => {
    try {
        const response = await fetch(`${API_URL}/itinerary`);
        if (!response.ok) throw new Error('Failed to fetch itinerary');
        return await response.json();
    } catch (error) {
        console.error('Error fetching itinerary:', error);
        return [];
    }
};

export const saveItinerary = async (itinerary: Trek[]): Promise<boolean> => {
    try {
        const response = await fetch(`${API_URL}/itinerary`, {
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
