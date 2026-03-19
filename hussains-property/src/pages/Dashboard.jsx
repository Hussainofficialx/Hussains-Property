import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertyContext';
import PropertyCard from '../components/properties/PropertyCard';
import { Home, Heart, MessageSquare, Settings, Plus, Edit, Trash2, Users } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { properties, wishlist } = useProperties();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) {
    return <Navigate to="/login" />;
  }

  const isSeller = user.role === 'Seller' || user.role === 'Agent' || user.role === 'Admin';
  
  // Mock data for seller
  const myProperties = properties.slice(0, 2); // Assume seller owns first 2
  const savedProperties = properties.filter(p => wishlist.includes(p.id));
  
  const mockLeads = [
    { id: 1, name: 'Alice Smith', property: 'Luxury Villa in Beverly Hills', date: '2026-03-18', status: 'New' },
    { id: 2, name: 'Bob Johnson', property: 'Modern Downtown Apartment', date: '2026-03-15', status: 'Contacted' },
  ];

  const renderBuyerDashboard = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Saved Properties</h2>
        {savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-50 rounded-lg">
            <Heart size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500 mb-4">You haven't saved any properties yet.</p>
            <Link to="/marketplace" className="text-brand-blue font-medium hover:underline">
              Browse Marketplace
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  const renderSellerDashboard = () => (
    <div className="space-y-8">
      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 border-l-4 border-l-brand-blue">
          <div className="bg-blue-50 p-3 rounded-full">
            <Home className="text-brand-blue h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Active Listings</p>
            <p className="text-2xl font-bold text-slate-800">{myProperties.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 border-l-4 border-l-brand-gold">
          <div className="bg-yellow-50 p-3 rounded-full">
            <Users className="text-brand-gold h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Leads</p>
            <p className="text-2xl font-bold text-slate-800">{mockLeads.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 border-l-4 border-l-green-500">
          <div className="bg-green-50 p-3 rounded-full">
            <MessageSquare className="text-green-500 h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Unread Messages</p>
            <p className="text-2xl font-bold text-slate-800">3</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* My Properties List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800">My Properties</h2>
            <Link to="/post-property" className="flex items-center gap-1 text-sm bg-brand-blue text-white px-3 py-1.5 rounded hover:bg-blue-800 transition">
              <Plus size={16} /> Add New
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {myProperties.map(property => (
              <div key={property.id} className="p-6 flex flex-col sm:flex-row gap-6 items-center hover:bg-slate-50 transition">
                <div className="w-full sm:w-32 h-24 rounded-lg overflow-hidden shrink-0">
                  <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <Link to={`/property/${property.id}`} className="font-bold text-slate-800 hover:text-brand-blue text-lg block mb-1">
                    {property.title}
                  </Link>
                  <p className="text-slate-500 text-sm mb-2">{property.location}</p>
                  <p className="text-brand-blue font-bold">${property.price.toLocaleString()}</p>
                </div>
                <div className="flex sm:flex-col gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                  <button className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded hover:bg-slate-50 transition text-sm">
                    <Edit size={16} /> Edit
                  </button>
                  <button className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition text-sm">
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leads/Inquiry Tracker */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800">Recent Leads</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {mockLeads.map(lead => (
              <div key={lead.id} className="p-6 hover:bg-slate-50 transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-800">{lead.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${lead.status === 'New' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                    {lead.status}
                  </span>
                </div>
                <p className="text-sm text-brand-blue font-medium mb-1 line-clamp-1">{lead.property}</p>
                <p className="text-xs text-slate-400">{lead.date}</p>
                <button className="mt-3 text-sm text-brand-blue hover:underline">View Message</button>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-100 text-center">
            <button className="text-sm font-medium text-slate-500 hover:text-brand-blue">View All Leads</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-brand-light min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Welcome back, {user.name}!</h1>
            <p className="text-slate-500">Here's what's happening with your properties today.</p>
          </div>
          <div className="flex gap-2">
            <span className="bg-brand-blue/10 text-brand-blue px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wide">
              {user.role} Account
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto">
          <button 
            className={`px-6 py-3 font-medium text-sm whitespace-nowrap transition-colors border-b-2 ${activeTab === 'overview' ? 'border-brand-blue text-brand-blue' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`px-6 py-3 font-medium text-sm whitespace-nowrap transition-colors border-b-2 ${activeTab === 'saved' ? 'border-brand-blue text-brand-blue' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('saved')}
          >
            Saved Properties ({savedProperties.length})
          </button>
          <button 
            className={`px-6 py-3 font-medium text-sm whitespace-nowrap transition-colors border-b-2 ${activeTab === 'settings' ? 'border-brand-blue text-brand-blue' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('settings')}
          >
            Account Settings
          </button>
        </div>

        {/* Content Area */}
        {activeTab === 'overview' && (
          isSeller ? renderSellerDashboard() : renderBuyerDashboard()
        )}
        
        {activeTab === 'saved' && (
          renderBuyerDashboard()
        )}
        
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 max-w-2xl">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Settings size={20} className="text-slate-400" /> User Settings
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input type="text" className="w-full p-2 border border-slate-300 rounded bg-slate-50" defaultValue={user.name} disabled />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" className="w-full p-2 border border-slate-300 rounded bg-slate-50" defaultValue={user.email} disabled />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <input type="text" className="w-full p-2 border border-slate-300 rounded bg-slate-50" defaultValue={user.role} disabled />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
