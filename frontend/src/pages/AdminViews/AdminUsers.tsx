import React, { useEffect, useState } from 'react';
import { Users, Search, RefreshCw, User } from 'lucide-react';

interface AppUser {
  id: number;
  username: string;
  email: string;
  role: string;
  created_at: string;
}

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:5001/api/admin/users');
      if (!res.ok) throw new Error('Failed to fetch users');
      const data = await res.json();
      setUsers(data);
    } catch (err: any) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filtered = users.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '—';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mb-1">Users</h1>
        <p className="text-gray-400 text-sm">All registered user accounts on Trekko</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#F3F4F6] border border-gray-100 text-gray-900 placeholder-gray-500 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-[#E94E4E]/50"
          />
        </div>
        <button
          onClick={fetchUsers}
          className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-100 text-gray-600 hover:text-gray-900 text-sm px-4 py-2.5 rounded-xl transition-all"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Stats badge */}
      <div className="inline-flex items-center gap-2 bg-[#E94E4E]/10 border border-[#E94E4E]/20 text-[#E94E4E] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
        <Users size={13} />
        {users.length} registered user{users.length !== 1 ? 's' : ''}
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 text-gray-500">
          <RefreshCw size={28} className="animate-spin mb-3 text-[#E94E4E]" />
          <span className="text-sm">Loading users...</span>
        </div>
      ) : error ? (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl p-6 text-center">
          ⚠️ {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-gray-500">
          <User size={36} className="mb-3 opacity-30" />
          <p className="text-sm">{search ? 'No users match your search.' : 'No users have registered yet.'}</p>
        </div>
      ) : (
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">#</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Name</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Email</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, idx) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-gray-600 text-sm">{idx + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#E94E4E]/20 flex items-center justify-center text-[#E94E4E] font-bold text-xs uppercase">
                        {user.username?.charAt(0) || '?'}
                      </div>
                      <span className="text-gray-900 text-sm font-medium">{user.username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-sm">{user.email}</td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{formatDate(user.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
