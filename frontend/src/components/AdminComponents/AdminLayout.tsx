import React from 'react';
import AdminSidebar from './AdminSidebar';
import { ViewState } from '../../types';
import { Search, Bell } from 'lucide-react';

interface Props {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  children: React.ReactNode;
  user: any;
  onLogout?: () => void;
}

const AdminLayout: React.FC<Props> = ({ currentView, setView, children, user, onLogout }) => {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <div className="print:hidden">
        <AdminSidebar currentView={currentView} setView={setView} onLogout={onLogout} />
      </div>
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10 flex-shrink-0 print:hidden">
          <div className="flex items-center space-x-4 flex-1">
             <div className="relative w-96">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="w-full bg-[#F3F4F6] border-none rounded-xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-[#E94E4E]/20 transition-all font-medium"
                />
             </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="relative">
              <button className="p-2.5 bg-gray-50 rounded-xl text-gray-500 hover:bg-gray-100 transition-all">
                <Bell size={20} />
              </button>
              <span className="absolute top-2 right-2 w-4 h-4 bg-[#E94E4E] border-2 border-white rounded-full flex items-center justify-center text-[8px] font-bold text-white">3</span>
            </div>

            <button
                onClick={() => setView(ViewState.ADMIN_ADD_LOCATION)}
                className="bg-[#E94E4E] text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:shadow-lg hover:shadow-[#E94E4E]/20 transition-all active:scale-95">
              + Add Location
            </button>
            
            <button 
              onClick={() => window.print()}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-100 hover:scale-105 transition-all print:hidden">
              Export PDF
            </button>

          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-10">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
