import React from 'react';
import Home from '../pages/Home';
import Explore from '../pages/Explore';
import TrekDetail from '../pages/TrekDetail';
import HiddenGems from '../pages/HiddenGems';
import Login from '../pages/Login';
import Itinerary from '../pages/Itinerary';
import Dashboard from '../pages/Dashboard';
import AdminDashboard from '../pages/AdminDashboard';
import UserProfile from '../pages/UserProfile';

import { ViewState, Trek } from '../types';

interface AppRoutesProps {
    currentView: ViewState;
    setView: (view: ViewState) => void;
    selectedTrek: Trek | null;
    handleTrekSelect: (trek: Trek) => void;
    user: any;
    handleLogin: (user: any) => void;
    itinerary: Trek[];
    setItinerary: (itinerary: Trek[]) => void;
}

const AppRoutes: React.FC<AppRoutesProps> = ({
    currentView,
    setView,
    selectedTrek,
    handleTrekSelect,
    user,
    handleLogin,
    itinerary,
    setItinerary,
}) => {
    const renderView = () => {
        switch (currentView) {
            case ViewState.HOME:
                return <Home setView={setView} />;
            case ViewState.EXPLORE:
                return <Explore onTrekSelect={handleTrekSelect} />;
            case ViewState.DETAILS:
                return selectedTrek ? (
                    <TrekDetail
                        trek={selectedTrek}
                        onBack={() => setView(ViewState.EXPLORE)}
                        onAddToPlan={(t) => setItinerary([...itinerary, t])}
                        isPlanned={itinerary.some((i) => i.id === selectedTrek.id)}
                    />
                ) : (
                    <Explore onTrekSelect={handleTrekSelect} />
                );
            case ViewState.PLANNER:
                return (
                    <Itinerary
                        itinerary={itinerary}
                        onRemove={(id) => setItinerary(itinerary.filter((i) => i.id !== id))}
                        onUpdate={(updated) => setItinerary(updated)}
                        onExplore={() => setView(ViewState.EXPLORE)}
                        isLoggedIn={!!user}
                        onLoginRequest={() => setView(ViewState.LOGIN)}
                    />
                );
            case ViewState.GEMS:
                return <HiddenGems />;
            case ViewState.LOGIN:
                return <Login onLogin={handleLogin} onCancel={() => setView(ViewState.HOME)} />;
            case ViewState.DASHBOARD:
                return <Dashboard itinerary={itinerary} setView={setView} onTrekSelect={handleTrekSelect} />;
            case ViewState.ADMIN:
                return <AdminDashboard />;
            case ViewState.PROFILE:
                return <UserProfile />;
            case ViewState.ANALYTICS:
                return <AdminDashboard />; // Reusing Admin for analytics charts as per Figure 8
            default:
                return <Home setView={setView} />;
        }
    };

    return <main>{renderView()}</main>;
};

export default AppRoutes;
