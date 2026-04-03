
import React from 'react';
import { Lock } from 'lucide-react';

interface AuthGuardProps {
  isLoggedIn: boolean;
  onLoginRequest: () => void;
  children: React.ReactNode;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ isLoggedIn, onLoginRequest, children }) => {
  if (!isLoggedIn) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center bg-white p-12 rounded-[3rem] shadow-2xl max-w-sm w-full mx-6 animate-in slide-in-from-bottom">
          <div className="bg-nepalRed/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
            <Lock className="text-nepalRed" size={40} />
          </div>
          <h2 className="text-3xl font-black mb-4 text-gray-900">Explorer Access</h2>
          <p className="text-gray-500 font-medium mb-10 leading-relaxed">
            Please login to access your personal itineraries and synced mountain plans.
          </p>
          <button 
            onClick={onLoginRequest} 
            className="w-full bg-nepalRed text-white py-5 rounded-[2rem] font-black shadow-xl shadow-red-100 hover:bg-red-700 transition-all active:scale-95"
          >
            Authenticate to Continue
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
