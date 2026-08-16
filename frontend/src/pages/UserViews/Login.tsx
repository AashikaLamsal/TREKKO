import React, { useState } from 'react';
import { Eye, EyeOff, UserPlus, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { api } from '../../services/api';

interface Props {
  onLogin: (user: any) => void;
  onAdminRequest: () => void;
}

const Login: React.FC<Props> = ({ onLogin, onAdminRequest }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  /**
   * HANDLE FORM SUBMISSION
   * This function manages both Login and Registration.
   * It sends the data to our API and handles the response.
   */
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (loading) return;
    
    setLoading(true);
    setError('');
    
    try {
      let result;
      
      if (isRegistering) {
        // CALL REGISTRATION API
        result = await api.register({ username, email, password });
      } else {
        // CALL LOGIN API
        result = await api.login({ email, password });
      }
      
      if (result.success) {
        if (isRegistering) {
          setSuccessMessage('Account created! You can now sign in below.');
          setIsRegistering(false);
          setPassword('');
        } else {
          // Send the user data to App.tsx to update the global state
          onLogin(result.user);
        }
      } else {
        setError(result.message || 'Authentication failed');
      }
    } catch (err) {
      setError('Connection error. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError('');
    setSuccessMessage('');
  };


  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden bg-gray-900">
      {/* Background Image with Parallax-like effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/login-bg.jpg" 
          className="w-full h-full object-cover opacity-60"
          alt="Himalayas"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-nepalBlue/40 via-transparent to-black/60" />
      </div>

      <div className="relative z-10 w-full max-w-md space-y-8 animate-fadeIn">
        {/* Glassmorphism Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-[40px] shadow-2xl p-8 sm:p-10 border border-white/20">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-nepalRed/10 rounded-2xl mb-6 transform hover:rotate-12 transition-transform">
              <ShieldCheck className="text-nepalRed" size={32} />
            </div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight leading-tight">
              {isRegistering ? 'Start Your' : 'Welcome'}
              <span className="block text-nepalBlue">Adventure</span>
            </h2>
            <p className="mt-3 text-sm font-bold text-gray-400">
              {isRegistering ? 'Join 2,400+ Himalayan explorers.' : 'Secure access to your smart trek companion.'}
            </p>
          </div>

          {successMessage && (
            <div className="mb-6 rounded-2xl bg-green-50 p-4 border border-green-100 flex items-center animate-bounceIn">
              <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
              <p className="text-xs font-black text-green-800 uppercase tracking-wide">{successMessage}</p>
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-2xl bg-red-50 p-4 border border-red-100 animate-shake">
              <p className="text-[10px] font-black uppercase tracking-widest text-[#E94E4E] text-center">{error}</p>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-4">
              {isRegistering && (
                <div className="space-y-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Explorer Name</label>
                  <div className="relative group">
                    <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-nepalBlue transition-colors" size={18} />
                    <input
                      type="text"
                      value={username}
                      onChange={e => setUsername(e.target.value)}
                      required
                      className="appearance-none rounded-2xl relative block w-full px-12 py-4 bg-gray-50 border-2 border-transparent placeholder-gray-300 text-gray-900 font-bold focus:outline-none focus:ring-0 focus:border-nepalBlue/30 focus:bg-white transition-all text-sm"
                      placeholder="e.g. Aashika Lamsal"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Connection</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-nepalBlue transition-colors" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="appearance-none rounded-2xl relative block w-full px-12 py-4 bg-gray-50 border-2 border-transparent placeholder-gray-300 text-gray-900 font-bold focus:outline-none focus:ring-0 focus:border-nepalBlue/30 focus:bg-white transition-all text-sm"
                    placeholder="explorer@trekko.co"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                   <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400">Security Key</label>
                   {!isRegistering && <a href="#" className="text-[10px] font-black text-nepalRed uppercase tracking-widest hover:underline">Reset?</a>}
                </div>
                <div className="relative group">
                  <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-nepalBlue transition-colors" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="appearance-none rounded-2xl relative block w-full px-12 py-4 bg-gray-50 border-2 border-transparent placeholder-gray-300 text-gray-900 font-bold focus:outline-none focus:ring-0 focus:border-nepalBlue/30 focus:bg-white transition-all text-sm"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-black rounded-2xl text-white bg-nepalRed hover:bg-red-600 focus:outline-none shadow-xl shadow-red-500/20 active:scale-[0.98] transition-all disabled:opacity-50 tracking-widest uppercase mt-4"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                  Authenticating...
                </div>
              ) : (isRegistering ? 'Create Explorer Account' : 'Initialize Session')}
            </button>
          </form>

          <div className="mt-10 pt-6 border-t border-gray-50 text-center">
              <p className="text-sm font-bold text-gray-400">
                 {isRegistering ? 'Already explore with us?' : 'First time at Trekko?'} 
                 <button onClick={toggleMode} className="ml-2 text-nepalBlue hover:text-nepalRed transition-colors font-black uppercase text-xs tracking-wider">
                    {isRegistering ? 'Sign In' : 'Create Account'}
                 </button>
              </p>
          </div>
        </div>
        
        <p className="text-center text-white/40 text-[10px] font-bold uppercase tracking-widest">
          © 2026 Trekko Technologies Nepal. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;