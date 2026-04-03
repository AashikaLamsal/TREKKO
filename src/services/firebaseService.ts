
import { MOCK_TREKS } from '../constants';
import { Trek } from '../types';

/**
 * MOCK DATABASE SERVICE
 * Since this is a student project, I am using a simulated service to handle data.
 * Later, this can be connected to a real Firebase or Node.js backend.
 */

export const FirebaseService = {
  // Function to get all treks from the constants
  getTreks: async (): Promise<Trek[]> => {
    return new Promise((resolve) => {
      // simulate a small delay like a real API
      setTimeout(() => resolve(MOCK_TREKS), 500);
    });
  },

  // Simulated Login Function
  login: async (email: string, pass: string) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Just checking if email and password are not empty
        if (email.includes('@') && pass.length >= 6) {
          resolve({
            uid: 'user_123',
            email: email,
            displayName: email.split('@')[0],
            photoURL: `https://ui-avatars.com/api/?name=${email}&background=003893&color=fff`
          });
        } else {
          reject(new Error('Invalid email or password.'));
        }
      }, 1000);
    });
  },

  // Simulated Signup Function
  signUp: async (email: string, pass: string, name: string) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!email.includes('@')) return reject(new Error('Invalid email.'));
        if (pass.length < 6) return reject(new Error('Password too short.'));

        resolve({
          uid: 'user_' + Date.now(),
          email,
          displayName: name,
          photoURL: `https://ui-avatars.com/api/?name=${name}&background=003893&color=fff`
        });
      }, 1000);
    });
  }
};
