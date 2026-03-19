import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertyContext';
import PropertyCard from '../components/properties/PropertyCard';
import { Heart, Search } from 'lucide-react';

const Wishlist = () => {
  const { user } = useAuth();
  const { properties, wishlist } = useProperties();

  if (!user) {
    return <Navigate to="/login" />;
  }

  const savedProperties = properties.filter(p => wishlist.includes(p.id));

  return (
    <div className="bg-brand-light min-h-[calc(100vh-140px)] py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
              <Heart className="text-brand-gold" fill="currentColor" /> My Wishlist
            </h1>
            <p className="text-slate-600 mt-2">Manage your saved properties ({savedProperties.length})</p>
          </div>
          <Link to="/marketplace" className="bg-white border border-slate-200 text-slate-700 px-6 py-2 rounded-md hover:bg-slate-50 transition shadow-sm flex items-center gap-2 font-medium">
            <Search size={18} /> Continue Analyzing
          </Link>
        </div>

        {savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-16 text-center max-w-2xl mx-auto mt-12">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
              <Heart size={48} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Your wishlist is empty</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              Save properties you love to your wishlist while browsing. 
              They'll appear here so you can easily compare them later.
            </p>
            <Link 
              to="/marketplace" 
              className="bg-brand-blue text-white px-8 py-3 rounded-md font-bold hover:bg-blue-800 transition shadow-sm inline-block"
            >
              Explore Properties
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
