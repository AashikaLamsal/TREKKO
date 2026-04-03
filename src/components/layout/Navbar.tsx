
import React, { useState, useEffect } from 'react';
import { Mountain, Compass, Calendar, Sparkles, User, LogOut, Menu, X, LayoutDashboard, ShieldAlert } from 'lucide-react';
import { ViewState } from '../../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isLoggedIn, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if we are on the Home page to decide text contrast
  const isHomeView = currentView === ViewState.HOME;

  // Logic for text and logo colors
  const textClass = (isHomeView && !scrolled) ? 'text-white' : 'text-gray-900';
  const subTextClass = (isHomeView && !scrolled) ? 'text-white/60' : 'text-gray-500';
  const navBgClass = scrolled
    ? (isHomeView ? 'bg-black/50 backdrop-blur-xl' : 'bg-white/80 backdrop-blur-xl shadow-sm')
    : 'bg-transparent';

  const navItems = [
    { label: 'Home', view: ViewState.HOME, icon: <Mountain size={16} /> },
    { label: 'Explore', view: ViewState.EXPLORE, icon: <Compass size={16} /> },
    { label: 'Planner', view: ViewState.PLANNER, icon: <Calendar size={16} /> },
    { label: 'Gems', view: ViewState.GEMS, icon: <Sparkles size={16} /> },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 py-4 ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center cursor-pointer group" onClick={() => setView(ViewState.HOME)}>
          <div className={`p-2 rounded-lg border mr-3 transition-all ${(isHomeView && !scrolled) ? 'bg-white/10 border-white/20' : 'bg-gray-100 border-gray-200'
            }`}>
            <Mountain className={(isHomeView && !scrolled) ? 'text-white' : 'text-nepalRed'} />
          </div>
          <div className="flex flex-col">
            {/* Fix: Adjust leading to ensure brand name and assistant subtext don't overlap */}
            <span className={`text-xl font-black tracking-tight block leading-tight transition-colors ${textClass}`}>TREKKO</span>
            <span className={`text-[9px] font-bold uppercase tracking-widest block transition-colors leading-tight ${subTextClass}`}>Smart Assistant</span>
          </div>
        </div>

        {/* Nav Items - Page Names fix */}
        <div className="hidden lg:flex items-center space-x-2">
          {navItems.map(item => (
            <button
              key={item.label}
              onClick={() => setView(item.view)}
              className={`flex items-center space-x-2 px-5 py-2 rounded-full font-bold transition-all text-sm ${currentView === item.view
                  ? 'bg-nepalRed text-white shadow-lg'
                  : `${textClass} hover:opacity-70`
                }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}

          <div className={`w-px h-6 mx-2 ${isHomeView && !scrolled ? 'bg-white/20' : 'bg-gray-200'}`}></div>

          {isLoggedIn ? (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setView(ViewState.ADMIN)}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-full font-bold transition-all text-sm border-2 ${currentView === ViewState.ADMIN
                    ? 'bg-red-800 text-white border-red-900 shadow-lg'
                    : 'bg-white text-gray-900 border-gray-100 hover:border-nepalRed'
                  }`}
              >
                <ShieldAlert size={16} />
                <span>Admin</span>
              </button>
              <button
                onClick={() => setView(ViewState.PROFILE)}
                className={`flex items-center space-x-3 px-6 py-2.5 rounded-full font-bold transition-all text-sm border-2 ${currentView === ViewState.PROFILE
                    ? 'bg-nepalBlue text-white border-blue-600 shadow-lg'
                    : 'bg-white text-gray-900 border-gray-100 hover:border-nepalBlue'
                  }`}
              >
                <User size={18} />
                <span>Profile</span>
              </button>
              <button onClick={onLogout} className={`p-2 transition-colors ${textClass} hover:text-nepalRed`}>
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setView(ViewState.LOGIN)}
              className="flex items-center space-x-2 px-6 py-2 rounded-full font-bold text-sm transition-all bg-nepalRed text-white shadow-xl hover:scale-105 active:scale-95"
            >
              <User size={16} />
              <span>Login</span>
            </button>
          )}
        </div>

        {/* Mobile menu button toggle */}
        <button className={`lg:hidden p-2 transition-colors ${textClass}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`lg:hidden absolute top-full left-0 w-full p-4 flex flex-col space-y-2 border-t backdrop-blur-2xl ${isHomeView ? 'bg-black/90 border-white/10' : 'bg-white/95 border-gray-100 shadow-xl text-gray-900'
          }`}>
          {navItems.map(item => (
            <button
              key={item.label}
              onClick={() => { setView(item.view); setIsOpen(false); }}
              className={`flex items-center space-x-3 p-4 rounded-xl font-bold transition-colors ${currentView === item.view ? 'bg-nepalRed text-white' : (isHomeView ? 'text-white hover:bg-white/10' : 'text-gray-900 hover:bg-gray-50')
                }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
