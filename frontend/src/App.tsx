import React, { useState } from 'react';
import Navbar from './components/NavigationBars/Navbar';
import AppRoutes from './routes/AppRoutes';
import { ViewState, Trek } from './types';
import { api } from './services/api';

const App: React.FC = () => {
  const [user, setUser] = useState<any>(() => {
    try {
      const saved = localStorage.getItem('trekko_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
      localStorage.removeItem('trekko_user');
      return null;
    }
  });
  const [currentView, setView] = useState<ViewState>(() => {
    const saved = localStorage.getItem('trekko_user');
    if (saved) {
      const u = JSON.parse(saved);
      return u.role === 'admin' ? ViewState.ADMIN : ViewState.HOME;
    }
    return ViewState.HOME;
  });
  const [selectedTrek, setSelectedTrek] = useState<Trek | null>(null);
  const [itinerary, setItinerary] = useState<Trek[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<{ id: number; name: string } | null>(null);

  /**
   * INITIAL DATA LOAD
   * We need to get the saved plans from the backend server when the app starts
   */
  React.useEffect(() => {
    const loadUserPlans = async () => {
      if (!user) return;
      // Using our unified API service to get saved treks
      const savedPlans = await api.getUserItinerary(user.id);
      if (savedPlans && savedPlans.length > 0) {
        setItinerary(savedPlans);
      }
    };
    loadUserPlans();
  }, [user?.id]);

  /**
   * SYNC PLANS TO BACKEND
   * Every time the itinerary changes, we save it to the server so it's not lost
   */
  React.useEffect(() => {
    if (user && itinerary.length >= 0) {
      // Auto-save the updated list to the database
      api.saveItinerary(user.id, itinerary);
    }
  }, [itinerary, user]);

  const handleTrekSelect = (trek: Trek) => {
    setSelectedTrek(trek);
    setView(ViewState.DETAILS);
    window.scrollTo(0, 0);
  };

  const handleLogin = (loggedUser: any) => {
    setUser(loggedUser);
    localStorage.setItem('trekko_user', JSON.stringify(loggedUser));
    if (loggedUser.role === 'admin') {
      setView(ViewState.ADMIN);
    } else {
      setView(ViewState.HOME);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {!currentView.startsWith('ADMIN') && currentView !== ViewState.LOGIN && (
        <Navbar
          currentView={currentView}
          setView={setView}
          isLoggedIn={!!user}
          onLogout={() => {
            setUser(null);
            setItinerary([]);
            localStorage.removeItem('trekko_user');
            setView(ViewState.HOME);
          }}
          setSearchQuery={setSearchQuery}
        />
      )}
      <AppRoutes
        currentView={currentView}
        setView={setView}
        selectedTrek={selectedTrek}
        handleTrekSelect={handleTrekSelect}
        user={user}
        handleLogin={handleLogin}
        itinerary={itinerary}
        setItinerary={setItinerary}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onLogout={() => {
          setUser(null);
          setItinerary([]);
          localStorage.removeItem('trekko_user');
          setView(ViewState.HOME);
        }}
      />
    </div>
  );
};

export default App;
