import React from 'react';
import { 
  LayoutDashboard, 
  MapPin, 
  PlusCircle, 
  Navigation, 
  Calendar,
  AlertTriangle, 
  Sparkles, 
  Users, 
  LogOut,
  UserCheck,
  Building2
} from 'lucide-react';
import { ViewState } from '../../types';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
  badge?: number;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick, badge }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between px-6 py-3.5 transition-all duration-300 group ${
      active 
        ? 'bg-[#2D1616] text-[#E94E4E] border-l-4 border-[#E94E4E]' 
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    <div className="flex items-center space-x-3">
      <span className={`${active ? 'text-[#E94E4E]' : 'text-gray-500 group-hover:text-white'}`}>
        {icon}
      </span>
    </div>
    {badge && (
      <span className="bg-[#E94E4E] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
        {badge}
      </span>
    )}
  </button>
);

interface Props {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  onLogout?: () => void;
}

const AdminSidebar: React.FC<Props> = ({ currentView, setView, onLogout }) => {
  return (
    <aside className="w-64 min-h-screen bg-[#1A1C1E] border-r border-white/5 flex flex-col">
      <div className="p-8 mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[#E94E4E] rounded-xl flex items-center justify-center text-white font-black text-xs">T</div>
          <span className="text-xl font-black text-white tracking-tighter uppercase">Trekko</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        <SidebarItem 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          active={currentView === ViewState.ADMIN}
          onClick={() => setView(ViewState.ADMIN)}
        />
        <SidebarItem 
          icon={<PlusCircle size={20} />} 
          label="Add Location" 
          active={currentView === ViewState.ADMIN_ADD_LOCATION}
          onClick={() => setView(ViewState.ADMIN_ADD_LOCATION)} 
        />
        <SidebarItem 
          icon={<MapPin size={20} />} 
          label="Locations" 
          active={currentView === ViewState.ADMIN_LOCATIONS}
          onClick={() => setView(ViewState.ADMIN_LOCATIONS)} 
        />
        <SidebarItem 
          icon={<Navigation size={20} />} 
          label="Itineraries" 
          active={currentView === ViewState.ADMIN_ITINERARIES}
          onClick={() => setView(ViewState.ADMIN_ITINERARIES)} 
        />
        <SidebarItem
          icon={<UserCheck size={20} />}
          label="Guides & Porters"
          active={currentView === ViewState.ADMIN_STAFF}
          onClick={() => setView(ViewState.ADMIN_STAFF)}
        />
        <SidebarItem 
          icon={<Sparkles size={20} />} 
          label="Hidden Gems" 
          active={currentView === ViewState.ADMIN_GEMS}
          onClick={() => setView(ViewState.ADMIN_GEMS)} 
        />

        <SidebarItem 
          icon={<Users size={20} />} 
          label="Users" 
          active={currentView === ViewState.ADMIN_USERS}
          onClick={() => setView(ViewState.ADMIN_USERS)} 
        />
        <SidebarItem 
          icon={<Calendar size={20} />} 
          label="Bookings" 
          active={currentView === ViewState.ADMIN_BOOKINGS}
          onClick={() => setView(ViewState.ADMIN_BOOKINGS)} 
        />
        <SidebarItem 
          icon={<Building2 size={20} />} 
          label="Hotels & Lodges" 
          active={currentView === ViewState.ADMIN_HOTELS}
          onClick={() => setView(ViewState.ADMIN_HOTELS)} 
        />

      </nav>

      <div className="p-4 border-t border-white/5 mt-auto pb-10">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center py-4 text-gray-400 hover:text-white hover:bg-red-500 transition-all duration-300 group rounded-xl hover:shadow-lg hover:shadow-red-500/20"
        >
          <LogOut size={20} className="text-gray-500 group-hover:text-white transition-colors" />
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
