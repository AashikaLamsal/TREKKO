import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import AppRoutes from './routes/AppRoutes';
import { ViewState, Trek } from './types';
import { fetchItinerary, saveItinerary } from './services/dataService';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedTrek, setSelectedTrek] = useState<Trek | null>(null);
  const [user, setUser] = useState<any>(null);
  const [itinerary, setItinerary] = useState<Trek[]>([]);

  /**
   * INITIAL DATA LOAD
   * We need to get the saved plans from the backend server when the app starts
   */
  React.useEffect(() => {
    const loadItinerary = async () => {
      const savedPlans = await fetchItinerary();
      if (savedPlans && savedPlans.length > 0) {
        setItinerary(savedPlans);
      }
    };
    loadItinerary();
  }, []);

  /**
   * SYNC PLANS TO BACKEND
   * Every time the itinerary changes, we save it to the server so it's not lost
   */
  React.useEffect(() => {
    if (itinerary.length > 0 || (user && itinerary.length === 0)) {
      saveItinerary(itinerary);
    }
  }, [itinerary]);

  const handleTrekSelect = (trek: Trek) => {
    setSelectedTrek(trek);
    setView(ViewState.DETAILS);
    window.scrollTo(0, 0);
  };

  const handleLogin = (loggedUser: any) => {
    setUser(loggedUser);
    setView(ViewState.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-white">
      {currentView !== ViewState.LOGIN && (
        <Navbar
          currentView={currentView}
          setView={setView}
          isLoggedIn={!!user}
          onLogout={() => {
            setUser(null);
            setView(ViewState.HOME);
          }}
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
      />
    </div>
  );
};

export default App;
