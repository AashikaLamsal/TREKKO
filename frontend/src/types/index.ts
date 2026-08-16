
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUIDE = 'guide'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  stats: {
    totalTreks: number;
    distanceCovered: number;
    highestPoint: number;
  };
  history: string[]; // IDs of treks
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Trek {
  id: string;
  name: string;
  region: string;
  days: number;
  difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Extreme';
  maxAltitude: number;
  description: string;
  image: string;
  coordinates: { lat: number; lng: number };
  amenities: string[];
  safety: {
    nearestHospital: string;
    policeStation: string;
    emergencyContact: string;
  };
  altitudeProfile: { day: number; elevation: number; label: string }[];
  reviews?: Review[];
  weatherAlert?: string;
  hazards?: {
    title: string;
    level: 'Low Risk' | 'Moderate' | 'High Risk';
    description: string;
    tips: string[];
  }[];
  currentWeather?: WeatherData;
  trailStatus?: 'Open' | 'Closed' | 'Caution';
  // UI-only state
  startDate?: string;
  notes?: string;
  planData?: any;
  discoveryInfo?: {
    author: string;
    story: string;
    status: string;
    originalImage: string;
  };
}

export interface GemComment {
  id: string;
  userName: string;
  text: string;
  date: string;
}

export interface HiddenGem {
  id: string;
  title: string;
  location: string;
  author: string;
  experience: string;
  image: string;
  likes: number;
  date: string;
  comments: GemComment[];
  status: 'Pending' | 'Approved' | 'Rejected';
  altitude?: string;
  badge?: string;
  difficulty?: 'EASY' | 'MODERATE' | 'HARD';
}

export enum ViewState {
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  DETAILS = 'DETAILS',
  PLANNER = 'PLANNER',
  BOOKINGS = 'BOOKINGS',
  GEMS = 'GEMS',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN = 'ADMIN',
  ADMIN_LOCATIONS = 'ADMIN_LOCATIONS',
  ADMIN_ADD_LOCATION = 'ADMIN_ADD_LOCATION',
  ADMIN_ITINERARIES = 'ADMIN_ITINERARIES',
  ADMIN_STAFF = 'ADMIN_STAFF',
  ADMIN_GEMS = 'ADMIN_GEMS',
  ADMIN_USERS = 'ADMIN_USERS',
  ADMIN_BOOKINGS = 'ADMIN_BOOKINGS',
  ADMIN_HOTELS = 'ADMIN_HOTELS',
  PROFILE = 'PROFILE',
  ANALYTICS = 'ANALYTICS',
  RESOURCES = 'RESOURCES',
  SEARCH = 'SEARCH',
  SAVED = 'SAVED',
  CATEGORY = 'CATEGORY',
  GUIDES = 'GUIDES',
  PERMITS = 'PERMITS',
  GEARS = 'GEARS',
  EMERGENCY = 'EMERGENCY'
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility?: number;
  uvIndex?: number;
  feelsLike?: number;
}

export interface SystemAlert {
  id: string;
  type: 'Weather' | 'Emergency' | 'Trail';
  message: string;
  severity: 'Low' | 'Medium' | 'High';
  date: string;
}

export interface ResourceData {
  permits: {
    foreigners: { name: string; requirement: string; fee: string }[];
    nepali: { name: string; requirement: string; fee: string }[];
  };
}
