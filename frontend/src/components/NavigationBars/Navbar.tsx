import React, { useState, useEffect, useRef } from 'react';
import { Mountain, Compass, Calendar, Sparkles, User, LogOut, Menu, X, Users, Search, BedDouble, FileBadge2, Backpack } from 'lucide-react';
import { ViewState } from '../../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  setSearchQuery: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isLoggedIn, onLogout, setSearchQuery }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalSearch(val);
    
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    
    searchTimeout.current = setTimeout(() => {
      if (val.trim()) {
        setSearchQuery(val);
        setView(ViewState.SEARCH);
      }
    }, 600);
  };

  const navItems = [
    { label: 'Home', view: ViewState.HOME, icon: <Mountain size={16} /> },
    { label: 'Explore', view: ViewState.EXPLORE, icon: <Compass size={16} /> },
    { label: 'Guides', view: ViewState.GUIDES, icon: <Users size={16} /> },
    { label: 'Bookings', view: ViewState.BOOKINGS, icon: <BedDouble size={16} /> },
    { label: 'Planner', view: ViewState.PLANNER, icon: <Calendar size={16} /> },
    { label: 'Permits', view: ViewState.PERMITS, icon: <FileBadge2 size={16} /> },
    { label: 'Gears', view: ViewState.GEARS, icon: <Backpack size={16} /> },
    { label: 'Gems', view: ViewState.GEMS, icon: <Sparkles size={16} /> },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-5 flex justify-center print:hidden">
      <div className={`w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-[2.5rem] transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-xl shadow-lg border border-white/40' : 'bg-white/40 backdrop-blur-md border border-white/20'
      }`}>
        {/* Logo Section */}
        <div className="flex items-center cursor-pointer min-w-[120px] flex-shrink-0" onClick={() => setView(ViewState.HOME)}>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-gray-900 leading-none">TREKKO</span>
          </div>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex items-center relative w-48 xl:w-64 flex-shrink-0 group px-4">
          <Search size={16} className="absolute left-7 text-gray-500 group-focus-within:text-nepalRed transition-colors" />
          <input 
            type="text" 
            placeholder="Search treks, gems..." 
            value={localSearch}
            onChange={handleSearchChange}
            className="w-full bg-gray-50/50 border border-gray-100/50 rounded-full py-2 pl-10 pr-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-nepalRed/20 transition-all"
          />
        </div>

        {/* Center Nav Items */}
        <div className="hidden lg:flex items-center bg-gray-50/50 p-1.5 rounded-full border border-gray-100/50">
          {navItems.map(item => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.label}
                onClick={() => setView(item.view)}
                className={`flex items-center space-x-1.5 px-4 py-2 xl:px-5 xl:py-2.5 rounded-full font-black text-[11px] xl:text-xs transition-all duration-500 ${
                  isActive 
                    ? 'bg-nepalRed text-white shadow-xl shadow-red-200' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white shadow-sm'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Login / Logout Section */}
        <div className="flex items-center min-w-[120px] flex-shrink-0 justify-end space-x-2">
          {isLoggedIn ? (
            <>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-5 py-2 xl:px-6 xl:py-2.5 rounded-full font-black text-[11px] xl:text-xs bg-white text-gray-700 border border-gray-100 hover:border-nepalRed hover:text-nepalRed transition-all flex-shrink-0"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => setView(ViewState.LOGIN)}
              className="flex items-center space-x-2 px-8 py-3 rounded-full font-black text-xs bg-nepalRed text-white shadow-xl shadow-red-100 hover:scale-105 active:scale-95 transition-all"
            >
              <User size={16} />
              <span>Login</span>
            </button>
          )}
        </div>

        {/* Mobile menu interface */}
        <button className="lg:hidden p-2 text-gray-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Expansion */}
      {isOpen && (
        <div className="lg:hidden absolute top-24 left-6 right-6 bg-white/95 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-white/50 space-y-4">
          {/* Mobile Search */}
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search anything..." 
              value={localSearch}
              onChange={handleSearchChange}
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-nepalRed/20"
            />
          </div>
          <div className="space-y-2">
            {navItems.map(item => (
              <button
                key={item.label}
                onClick={() => { setView(item.view); setIsOpen(false); }}
                className={`flex items-center space-x-4 w-full p-4 rounded-2xl font-black transition-all ${
                  currentView === item.view ? 'bg-nepalRed text-white shadow-lg' : 'text-gray-900 hover:bg-gray-50'
                }`}
              >
                <div className={currentView === item.view ? 'text-white' : 'text-nepalRed'}>{item.icon}</div>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
