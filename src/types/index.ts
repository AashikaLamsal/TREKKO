
export enum UserRole {
  ADMIN = 'ADMIN',
  TREKKER = 'TREKKER',
  GUIDE = 'GUIDE',
  MODERATOR = 'MODERATOR'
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
  trailStatus?: 'Open' | 'Closed' | 'Caution';
  // UI-only state
  startDate?: string;
  notes?: string;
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
}

export enum ViewState {
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  DETAILS = 'DETAILS',
  PLANNER = 'PLANNER',
  GEMS = 'GEMS',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  ADMIN = 'ADMIN',
  PROFILE = 'PROFILE',
  ANALYTICS = 'ANALYTICS'
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
}

export interface SystemAlert {
  id: string;
  type: 'Weather' | 'Emergency' | 'Trail';
  message: string;
  severity: 'Low' | 'Medium' | 'High';
  date: string;
}
