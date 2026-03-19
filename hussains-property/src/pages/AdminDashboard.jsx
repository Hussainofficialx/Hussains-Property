import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Users, FileText, BarChart3, Settings, ShieldAlert, Check, X, Shield } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('analytics');

  // Strict role check
  if (!user || user.role !== 'Admin') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
          <ShieldAlert size={40} />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Access Denied</h1>
        <p className="text-slate-500 max-w-md">You do not have the required permissions to view this page. This area is restricted to administrators only.</p>
      </div>
    );
  }

  // Mock data
  const stats = [
    { title: 'Total Users', value: '1,248', growth: '+12%', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { title: 'Active Listings', value: '856', growth: '+5%', icon: FileText, color: 'text-brand-gold', bg: 'bg-yellow-50' },
    { title: 'Monthly Revenue', value: '$45,200', growth: '+18%', icon: BarChart3, color: 'text-green-500', bg: 'bg-green-50' },
  ];

  const pendingListings = [
    { id: 101, title: 'Downtown Penthouse', agent: 'Sarah Agent', date: 'Oct 24, 2026', price: '$1,200,000' },
    { id: 102, title: 'Suburban Family Home', agent: 'John Owner', date: 'Oct 23, 2026', price: '$650,000' },
    { id: 103, title: 'Luxury Mansion', agent: 'Emma Real Estate', date: 'Oct 22, 2026', price: '$5,500,000' },
  ];

  const recentUsers = [
    { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'Buyer', joined: 'Today' },
    { id: 2, name: 'Bob Johnson', email: 'bob@example.com', role: 'Seller', joined: 'Yesterday' },
    { id: 3, name: 'Charlie agent', email: 'charlie@agencies.com', role: 'Agent', joined: 'Oct 20, 2026' },
  ];

  return (
    <div className="bg-slate-100 min-h-screen font-sans">
      <div className="flex h-[calc(100vh-80px)] overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-brand-blue text-white flex flex-col h-full shrink-0">
          <div className="p-6 border-b border-blue-800">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Shield className="text-brand-gold" /> Admin Panel
            </h2>
          </div>
          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1">
              {[
                { id: 'analytics', label: 'Dashboard & Analytics', icon: BarChart3 },
                { id: 'listings', label: 'Pending Listings', icon: FileText, badge: '3' },
                { id: 'users', label: 'User Management', icon: Users },
                { id: 'settings', label: 'Platform Settings', icon: Settings },
              ].map(item => (
                <li key={item.id}>
                  <button 
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-6 py-3 transition-colors text-left ${
                      activeTab === item.id ? 'bg-blue-800 border-l-4 border-brand-gold' : 'hover:bg-blue-800/50 border-l-4 border-transparent text-slate-300 hover:text-white'
                    }`}
                  >
                    <item.icon size={18} className={activeTab === item.id ? 'text-brand-gold' : ''} />
                    <span className="flex-1 text-sm font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{item.badge}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          
          <header className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 capitalize">
                {activeTab.replace('-', ' ')}
              </h1>
              <p className="text-slate-500 text-sm mt-1">Manage platform settings and view site-wide analytics.</p>
            </div>
            <div className="text-sm font-medium text-slate-500">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </header>

          {/* Analytics View */}
          {activeTab === 'analytics' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center gap-4">
                    <div className={`${stat.bg} ${stat.color} p-4 rounded-full`}>
                      <stat.icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.title}</h3>
                      <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-slate-800">{stat.value}</span>
                        <span className="text-green-500 text-xs font-bold mb-1">{stat.growth}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Mock Chart Area */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-4">Traffic Overview</h3>
                  <div className="h-64 bg-slate-50 rounded border border-slate-100 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute bottom-0 w-full flex items-end justify-around px-4 h-full pt-8">
                       {/* Mock bars */}
                       {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                         <div key={i} className="w-8 bg-brand-blue rounded-t-sm" style={{ height: `${h}%` }}></div>
                       ))}
                    </div>
                  </div>
                </div>

                {/* Quick Actions / Important Notices */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-4">System Status</h3>
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600 font-medium text-sm">Main Database</span>
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">Operational</span>
                    </li>
                    <li className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600 font-medium text-sm">Image Storage</span>
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">Operational</span>
                    </li>
                    <li className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600 font-medium text-sm">Payment Gateway</span>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded">Degraded</span>
                    </li>
                  </ul>
                  
                  <h3 className="text-lg font-bold text-slate-800 mt-6 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm rounded transition">Generate Report</button>
                    <button className="py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm rounded transition">Clear Cache</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pending Listings View */}
          {activeTab === 'listings' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-bold text-slate-800">Listings Awaiting Approval</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="p-4 font-semibold">Property ID / Title</th>
                      <th className="p-4 font-semibold">Submitted By</th>
                      <th className="p-4 font-semibold">Date</th>
                      <th className="p-4 font-semibold">Price</th>
                      <th className="p-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {pendingListings.map(listing => (
                      <tr key={listing.id} className="hover:bg-slate-50 transition">
                        <td className="p-4">
                          <div className="font-bold text-brand-blue">#{listing.id}</div>
                          <div className="font-medium text-slate-800">{listing.title}</div>
                        </td>
                        <td className="p-4 text-slate-600 font-medium">{listing.agent}</td>
                        <td className="p-4 text-slate-500">{listing.date}</td>
                        <td className="p-4 font-bold text-slate-800">{listing.price}</td>
                        <td className="p-4 flex justify-end gap-2">
                          <button className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100 transition" title="Approve">
                            <Check size={18} />
                          </button>
                          <button className="p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100 transition" title="Reject">
                            <X size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* User Management View */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
              <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Latest Registered Users</h3>
                <div className="relative">
                  <input type="text" placeholder="Search users by email..." className="py-2 pl-4 pr-10 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-brand-blue" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="p-4 font-semibold">Name</th>
                      <th className="p-4 font-semibold">Email</th>
                      <th className="p-4 font-semibold">Role</th>
                      <th className="p-4 font-semibold">Joined</th>
                      <th className="p-4 font-semibold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {recentUsers.map(u => (
                      <tr key={u.id} className="hover:bg-slate-50 transition">
                        <td className="p-4 font-bold text-slate-800">{u.name}</td>
                        <td className="p-4 text-slate-600">{u.email}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 text-xs font-bold rounded-full ${u.role === 'Buyer' ? 'bg-blue-100 text-blue-700' : u.role === 'Seller' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="p-4 text-slate-500">{u.joined}</td>
                        <td className="p-4 text-right">
                          <span className="text-green-500 font-medium text-xs border border-green-200 bg-green-50 px-2 py-1 rounded">Active</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Settings View */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-2xl animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-lg font-bold text-slate-800 mb-6">Global Platform Settings</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Site Name</label>
                  <input type="text" className="w-full p-2 border border-slate-300 rounded bg-slate-50" defaultValue="Hussain's Property" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Contact Email</label>
                  <input type="email" className="w-full p-2 border border-slate-300 rounded bg-slate-50" defaultValue="admin@hussainsproperty.com" />
                </div>
                <div>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 text-brand-blue" defaultChecked />
                    <span className="text-sm font-medium text-slate-700">Require approval for new property listings</span>
                  </label>
                </div>
                <div>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 text-brand-blue" defaultChecked />
                    <span className="text-sm font-medium text-slate-700">Enable user registration</span>
                  </label>
                </div>
                <button type="button" className="bg-brand-blue text-white font-bold py-2 px-6 rounded hover:bg-blue-800 transition shadow-sm">
                  Save Changes
                </button>
              </form>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
