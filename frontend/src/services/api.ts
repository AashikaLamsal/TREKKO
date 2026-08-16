
/**
 * API SERVICE
 * This file handles all the network requests to our backend server.
 * I am using the standard fetch API to communicate with the Node.js/Express server.
 */

const BASE_URL = 'http://localhost:5001/api';

export const api = {
    // TREKS: Fetching the list of treks for the Explore page
    getTreks: async () => {
        const response = await fetch(`${BASE_URL}/treks`);
        const data = await response.json();
        return data.treks || [];
    },
    
    // TREKS: Adding a new trek (used in Admin dashboard)
    addTrek: async (trekData: any) => {
        const response = await fetch(`${BASE_URL}/treks`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(trekData)
        });
        return await response.json();
    },

    // GEMS: Fetching community-submitted hidden gems
    getGems: async () => {
        const response = await fetch(`${BASE_URL}/gems`);
        return await response.json();
    },

    // GEMS: Submitting a new hidden gem
    addGem: async (gemData: any) => {
        const response = await fetch(`${BASE_URL}/gems`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(gemData)
        });
        return await response.json();
    },

    // USER AUTH: Logging in the user
    login: async (credentials: any) => {
        const response = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        return await response.json();
    },

    // USER AUTH: Registering a new user
    register: async (userData: any) => {
        const response = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return await response.json();
    },

    // ITINERARY: Getting the user's saved trekking plans
    getUserItinerary: async (userId: string | number) => {
        const response = await fetch(`${BASE_URL}/itinerary/${userId}`);
        return await response.json();
    },

    // ITINERARY: Saving the entire planned list
    saveItinerary: async (userId: string | number, itinerary: any[]) => {
        const response = await fetch(`${BASE_URL}/itinerary/${userId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(itinerary)
        });
        return response.ok;
    },

    // ITINERARY: Saving a custom day-by-day plan
    saveCustomPlan: async (userId: string | number, trekId: string, planData: any[]) => {
        const response = await fetch(`${BASE_URL}/itinerary/save-plan`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, trekId, planData })
        });
        return response.ok;
    },

    // SERVICES: Fetching available guides and porters
    getGuidesPorters: async () => {
        const response = await fetch(`${BASE_URL}/guides-porters`);
        return await response.json();
    },

    // BOOKING: Creating a new guide/porter booking
    createBooking: async (bookingData: any) => {
        const response = await fetch(`${BASE_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });
        return await response.json();
    },

    // BOOKING: Creating a new hotel/lodge booking
    createHotelBooking: async (bookingData: any) => {
        const response = await fetch(`${BASE_URL}/hotel-bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });
        return await response.json();
    },

    // RESOURCES: Fetching gear and permit information
    getResources: async () => {
        const response = await fetch(`${BASE_URL}/resources`);
        return await response.json();
    },

    // ADMIN: Fetching dashboard statistics
    getAdminStats: async () => {
        const response = await fetch(`${BASE_URL}/admin/stats`);
        return await response.json();
    }
};

export default api;
