import React from 'react';
import Home from '../pages/PublicViews/Home';
import Explore from '../pages/PublicViews/Explore';
import TrekDetail from '../pages/PublicViews/TrekDetail';
import HiddenGems from '../pages/PublicViews/HiddenGems';
import Resources from '../pages/PublicViews/Resources';
import Login from '../pages/UserViews/Login';
import Itinerary from '../pages/UserViews/Itinerary';
import BookingServices from '../pages/UserViews/BookingServices';
import AdminDashboard from '../pages/AdminViews/AdminDashboard';
import AdminLocations from '../pages/AdminViews/AdminLocations';
import AddLocation from '../pages/AdminViews/AddLocation';
import AdminItineraries from '../pages/AdminViews/AdminItineraries';
import AdminStaff from '../pages/AdminViews/AdminStaff';
import AdminHiddenGems from '../pages/AdminViews/AdminHiddenGems';
import AdminUsers from '../pages/AdminViews/AdminUsers';
import AdminBookings from '../pages/AdminViews/AdminBookings';
import AdminHotels from '../pages/AdminViews/AdminHotels';
import UserProfile from '../pages/UserViews/UserProfile';
import AdminLayout from '../components/AdminComponents/AdminLayout';
import SearchResults from '../pages/PublicViews/SearchResults';
import SavedPlaces from '../pages/UserViews/SavedPlaces';
import GuideDirectory from '../pages/PublicViews/GuideDirectory';
import CategoryView from '../pages/PublicViews/CategoryView';


import { ViewState, Trek, User } from '../types';
import { trekItineraries, gemItineraries } from '../constants/itineraryData';

/**
 * APP ROUTES COMPONENT
 * This is the "brain" of the frontend navigation.
 * It uses a switch statement to decide which page to show based on the 'currentView' state.
 */

interface AppRoutesProps {
    currentView: ViewState;
    setView: (view: ViewState) => void;
    selectedTrek: Trek | null;
    handleTrekSelect: (trek: Trek) => void;
    user: User | null;
    handleLogin: (user: User) => void;
    itinerary: Trek[];
    setItinerary: (itinerary: Trek[]) => void;
    onLogout: () => void;
    searchQuery: string;
    selectedCategory: { id: number, name: string } | null;
    setSelectedCategory: (cat: { id: number, name: string }) => void;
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
    onLogout,
    searchQuery,
    selectedCategory,
    setSelectedCategory
}) => {

    // Helper function to render the correct view/page
    const renderView = () => {
        switch (currentView) {
            case ViewState.HOME:
                return (
                    <Home
                        setView={setView}
                        onCategorySelect={(cat: { id: number, name: string }) => {
                            setSelectedCategory(cat);
                            setView(ViewState.CATEGORY);
                        }}
                    />
                );

            case ViewState.EXPLORE:
                // Main discovery page for all treks
                return <Explore onTrekSelect={handleTrekSelect} />;

            case ViewState.DETAILS:
                // Detailed view for a specific trek
                return selectedTrek ? (
                    <TrekDetail
                        trek={selectedTrek}
                        onBack={() => setView(ViewState.EXPLORE)}
                        onAddToPlan={(t: Trek) => {
                            // Get the professional itinerary from our constants file
                            const defaultPlan = trekItineraries[t.name] || [];

                            // Create a copy of the trek with the plan data included
                            const trekWithPlan: Trek = {
                                ...t,
                                planData: defaultPlan.length > 0 ? defaultPlan : t.planData
                            };

                            // Add to user's local plan if it's not already there
                            if (!itinerary.some((item: Trek) => item.id === t.id)) {
                                setItinerary([...itinerary, trekWithPlan]);
                            }
                            setView(ViewState.PLANNER);
                        }}
                        isPlanned={itinerary.some((item: Trek) => item.id === selectedTrek.id)}
                        setView={setView}
                    />
                ) : (
                    <Explore onTrekSelect={handleTrekSelect} />
                );

            case ViewState.PLANNER:
                // Personal itinerary management page
                return (
                    <Itinerary
                        itinerary={itinerary}
                        onRemove={(id: string) => setItinerary(itinerary.filter((i: Trek) => i.id !== id))}
                        onUpdate={(id: string, updates: Partial<Trek>) => setItinerary(itinerary.map((t: Trek) => t.id === id ? { ...t, ...updates } : t))}
                        onExplore={() => setView(ViewState.EXPLORE)}
                        isLoggedIn={!!user}
                        onLoginRequest={() => setView(ViewState.LOGIN)}
                        user={user}
                    />
                );

            case ViewState.GEMS:
                // Community hidden gems discovery page
                return (
                    <HiddenGems
                        user={user}
                        onAddToPlan={(gem: any) => {
                            // Map the hidden gem to our Trek type so it can be added to the planner
                            const gemAsTrek: Trek = {
                                id: `gem-${gem.id}`,
                                name: gem.title,
                                region: gem.location,
                                image: gem.image,
                                description: gem.experience,
                                days: 2,
                                difficulty: (gem.difficulty as any) || 'Moderate',
                                maxAltitude: Number(gem.altitude) || 0,
                                coordinates: { lat: 28.3, lng: 83.9 },
                                amenities: [],
                                safety: {
                                    nearestHospital: 'Local Health Post',
                                    policeStation: 'Regional Police',
                                    emergencyContact: '1144'
                                },
                                altitudeProfile: [],
                                planData: gemItineraries[gem.title] || []
                            };

                            if (!itinerary.some((i: Trek) => i.id === gemAsTrek.id)) {
                                setItinerary([...itinerary, gemAsTrek]);
                            }
                            setView(ViewState.PLANNER);
                        }}
                    />
                );
            case ViewState.RESOURCES:
return <Resources initialTab="hub" />;
            case ViewState.PERMITS:
return <Resources initialTab="permits" />;
            case ViewState.GEARS:
return <Resources initialTab="gear" />;
            case ViewState.BOOKINGS:
return <BookingServices itinerary={itinerary} user={user} setView={setView} />;
            case ViewState.LOGIN:
return <Login onLogin={handleLogin} onAdminRequest={() => setView(ViewState.LOGIN)} />;
            case ViewState.ADMIN:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminDashboard setView={setView} />
    </AdminLayout>
);
            case ViewState.ADMIN_LOCATIONS:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminLocations setView={setView} />
    </AdminLayout>
);
            case ViewState.ADMIN_ADD_LOCATION:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AddLocation />
    </AdminLayout>
);
            case ViewState.ADMIN_ITINERARIES:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminItineraries setView={setView} />
    </AdminLayout>
);
            case ViewState.ADMIN_STAFF:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminStaff />
    </AdminLayout>
);
            case ViewState.ADMIN_GEMS:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminHiddenGems />
    </AdminLayout>
);
            case ViewState.ADMIN_USERS:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminUsers />
    </AdminLayout>
);
            case ViewState.ADMIN_BOOKINGS:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminBookings />
    </AdminLayout>
);
            case ViewState.ADMIN_HOTELS:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminHotels />
    </AdminLayout>
);
            case ViewState.PROFILE:
return <UserProfile user={user} />;
            case ViewState.SEARCH:
return <SearchResults searchQuery={searchQuery} onTrekSelect={handleTrekSelect} setView={setView} />;
            case ViewState.SAVED:
return <SavedPlaces user={user} onTrekSelect={handleTrekSelect} setView={setView} />;
            case ViewState.CATEGORY:
return selectedCategory ? (
    <CategoryView
        categoryId={selectedCategory.id}
        categoryName={selectedCategory.name}
        onTrekSelect={handleTrekSelect}
        setView={setView}
    />
) : <Home
    setView={setView}
    onCategorySelect={(cat: { id: number, name: string }) => {
        setSelectedCategory(cat);
        setView(ViewState.CATEGORY);
    }}
/>;
            case ViewState.GUIDES:
return <GuideDirectory />;
            case ViewState.ANALYTICS:
return (
    <AdminLayout currentView={currentView} setView={setView} user={user} onLogout={onLogout}>
        <AdminDashboard setView={setView} />
    </AdminLayout>
);
            default:
return (
    <Home
        setView={setView}
        onCategorySelect={(cat: { id: number, name: string }) => {
            setSelectedCategory(cat);
            setView(ViewState.CATEGORY);
        }}
    />
);
        }
    };

return <main>{renderView()}</main>;
};

export default AppRoutes;
