
import { authReducer } from './slices/authSlice';

// A simple store implementation for the project
export const store = {
  auth: authReducer,
};

// Simplified dispatch and selector logic for the app
export const useAuth = (state: any) => state.auth;
