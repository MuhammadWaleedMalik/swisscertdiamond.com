'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  FiUsers, FiSettings, FiPackage, FiTrash2, FiPause, FiPlay,
  FiSave, FiRefreshCw, FiShield, FiMail, FiPhone, FiMapPin,
  FiSearch, FiAlertCircle
} from 'react-icons/fi';

interface UserData {
  _id: string;
  name: string;
  email: string;
  fullName: string;
  age: number;
  experience: string;
  package: string;
  packageStatus: string;
  createdAt: string;
}

interface Settings {
  contactEmail: string;
  contactPhone: string;
  address: string;
}

const tabs = [
  { id: 'users', label: 'Users', icon: FiUsers },
  { id: 'packages', label: 'Packages', icon: FiPackage },
  { id: 'settings', label: 'Settings', icon: FiSettings },
];

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState<UserData[]>([]);
  const [settings, setSettings] = useState<Settings>({ contactEmail: '', contactPhone: '', address: '' });
  const [loadingData, setLoadingData] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (res.ok) setUsers(data.users || []);
    } catch (err) {
      console.error('Failed to fetch users', err);
    }
  }, []);

  const fetchSettings = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/settings');
      const data = await res.json();
      if (res.ok && data.settings) {
        setSettings({
          contactEmail: data.settings.contactEmail || '',
          contactPhone: data.settings.contactPhone || '',
          address: data.settings.address || '',
        });
      }
    } catch (err) {
      console.error('Failed to fetch settings', err);
    }
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') {
      setLoadingData(true);
      Promise.all([fetchUsers(), fetchSettings()]).finally(() => setLoadingData(false));
    }
  }, [user, fetchUsers, fetchSettings]);

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setUsers(users.filter((u) => u._id !== id));
      }
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  const handleToggleSuspend = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageStatus: newStatus }),
      });
      if (res.ok) {
        setUsers(users.map((u) => (u._id === id ? { ...u, packageStatus: newStatus } : u)));
      }
    } catch (err) {
      console.error('Toggle suspend failed', err);
    }
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        alert('Settings saved successfully!');
      }
    } catch (err) {
      console.error('Save settings failed', err);
    } finally {
      setSavingSettings(false);
    }
  };

  if (authLoading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin h-10 w-10 border-4 border-green-600 border-t-transparent rounded-full" />
          <p className="text-sm text-gray-500" style={{ fontFamily: "'Lato', sans-serif" }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') return null;

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
              <FiShield size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Admin Dashboard
              </h1>
              <p className="text-gray-400 text-sm" style={{ fontFamily: "'Lato', sans-serif" }}>
                Manage users, packages, and site settings
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-xs text-gray-400 uppercase tracking-wider" style={{ fontFamily: "'Lato', sans-serif" }}>Total Users</p>
              <p className="text-2xl font-bold mt-1">{users.length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-xs text-gray-400 uppercase tracking-wider" style={{ fontFamily: "'Lato', sans-serif" }}>Basic Plans</p>
              <p className="text-2xl font-bold mt-1 text-green-400">{users.filter((u) => u.package === 'basic').length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-xs text-gray-400 uppercase tracking-wider" style={{ fontFamily: "'Lato', sans-serif" }}>Standard Plans</p>
              <p className="text-2xl font-bold mt-1 text-emerald-400">{users.filter((u) => u.package === 'standard').length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-xs text-gray-400 uppercase tracking-wider" style={{ fontFamily: "'Lato', sans-serif" }}>Premium Plans</p>
              <p className="text-2xl font-bold mt-1 text-yellow-400">{users.filter((u) => u.package === 'premium').length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl shadow-sm border border-gray-200 p-1 mb-8 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${
                activeTab === tab.id
                  ? 'bg-green-700 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* ────── Users Tab ────── */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                All Users ({filteredUsers.length})
              </h2>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-initial">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-green-600"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  />
                </div>
                <button
                  onClick={fetchUsers}
                  className="p-2.5 text-gray-500 hover:text-green-700 border border-gray-200 rounded-xl hover:border-green-300 transition-colors"
                  title="Refresh"
                >
                  <FiRefreshCw size={16} />
                </button>
              </div>
            </div>

            {filteredUsers.length === 0 ? (
              <div className="p-12 text-center">
                <FiAlertCircle className="mx-auto text-gray-300 mb-3" size={40} />
                <p className="text-gray-500 text-sm" style={{ fontFamily: "'Lato', sans-serif" }}>No users found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm" style={{ fontFamily: "'Lato', sans-serif" }}>
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">User</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Email</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Age</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Package</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Status</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Joined</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredUsers.map((u) => (
                      <tr key={u._id} className="hover:bg-green-50/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-green-700 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900">{u.fullName}</p>
                              <p className="text-xs text-gray-400">@{u.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{u.email}</td>
                        <td className="px-6 py-4 text-gray-600">{u.age || '—'}</td>
                        <td className="px-6 py-4">
                          {u.package === 'none' ? (
                            <span className="text-xs text-gray-400 font-medium">None</span>
                          ) : (
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              u.package === 'premium'
                                ? 'bg-yellow-100 text-yellow-700'
                                : u.package === 'standard'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-green-100 text-green-700'
                            }`}>
                              {u.package}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            u.packageStatus === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-600'
                          }`}>
                            {u.packageStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-xs">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {u.package !== 'none' && (
                              <button
                                onClick={() => handleToggleSuspend(u._id, u.packageStatus)}
                                className={`p-2 rounded-lg transition-colors ${
                                  u.packageStatus === 'active'
                                    ? 'text-orange-600 hover:bg-orange-50 border border-orange-200'
                                    : 'text-green-600 hover:bg-green-50 border border-green-200'
                                }`}
                                title={u.packageStatus === 'active' ? 'Suspend package' : 'Reactivate package'}
                              >
                                {u.packageStatus === 'active' ? <FiPause size={14} /> : <FiPlay size={14} />}
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteUser(u._id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
                              title="Delete user"
                            >
                              <FiTrash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ────── Packages Tab ────── */}
        {activeTab === 'packages' && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                User Packages
              </h2>
              <p className="text-xs text-gray-400 mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>
                View and manage user subscription packages
              </p>
            </div>

            {users.filter((u) => u.package !== 'none').length === 0 ? (
              <div className="p-12 text-center">
                <FiPackage className="mx-auto text-gray-300 mb-3" size={40} />
                <p className="text-gray-500 text-sm" style={{ fontFamily: "'Lato', sans-serif" }}>No active packages found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm" style={{ fontFamily: "'Lato', sans-serif" }}>
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">User</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Email</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Package</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">Status</th>
                      <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.filter((u) => u.package !== 'none').map((u) => (
                      <tr key={u._id} className="hover:bg-green-50/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-green-700 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                            <p className="font-bold text-gray-900">{u.fullName}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            u.package === 'premium'
                              ? 'bg-yellow-100 text-yellow-700'
                              : u.package === 'standard'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {u.package}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            u.packageStatus === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-600'
                          }`}>
                            {u.packageStatus === 'active' ? '● Active' : '● Suspended'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleToggleSuspend(u._id, u.packageStatus)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                              u.packageStatus === 'active'
                                ? 'bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-100'
                                : 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100'
                            }`}
                          >
                            {u.packageStatus === 'active' ? <><FiPause size={12} /> Suspend</> : <><FiPlay size={12} /> Activate</>}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ────── Settings Tab ────── */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Site Settings
              </h2>
              <p className="text-xs text-gray-400 mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
                Update the main contact information displayed on the website
              </p>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                    Contact Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FiMail className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      value={settings.contactEmail}
                      onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                      className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm bg-gray-50/50"
                      placeholder="info@swisscertdiamond.ch"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                    Contact Phone
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FiPhone className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={settings.contactPhone}
                      onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                      className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm bg-gray-50/50"
                      placeholder="+41 76 360 88 88"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                    Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FiMapPin className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                      className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm bg-gray-50/50"
                      placeholder="Zurich, Switzerland"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSaveSettings}
                  disabled={savingSettings}
                  className="flex items-center gap-2 px-6 py-3 bg-green-800 text-white text-sm font-bold uppercase tracking-wider rounded-xl hover:bg-green-900 transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {savingSettings ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <FiSave size={15} />
                      Save Settings
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
