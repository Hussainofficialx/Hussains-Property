import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import { useProperties } from '../../context/PropertyContext';
import { useAuth } from '../../context/AuthContext';

const PropertyCard = ({ property }) => {
  const { wishlist, toggleWishlist } = useProperties();
  const { user } = useAuth();
  
  const isWishlisted = wishlist.includes(property.id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden group">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-brand-blue text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
            {property.type}
          </span>
          {property.featured && (
            <span className="bg-brand-gold text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
              Featured
            </span>
          )}
        </div>
        
        {user && (
          <button 
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(property.id);
            }}
            className={`absolute top-4 right-4 p-2 rounded-full shadow transition-colors ${
              isWishlisted ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-white text-slate-400 hover:text-red-500'
            }`}
          >
            <Heart size={20} className={isWishlisted ? "fill-current" : ""} />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col h-full">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/property/${property.id}`} className="hover:text-brand-blue">
            <h3 className="text-xl font-bold text-slate-800 line-clamp-1">{property.title}</h3>
          </Link>
        </div>
        
        <p className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin size={16} className="mr-1 text-brand-gold" /> {property.location}
        </p>

        <p className="text-2xl font-bold text-brand-blue mb-4">
          {formatPrice(property.price)}
        </p>

        {/* Features */}
        <div className="flex items-center justify-between py-4 border-t border-slate-100 text-sm text-slate-600 mb-4">
          <div className="flex items-center gap-1">
            <Bed size={18} className="text-slate-400" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath size={18} className="text-slate-400" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Square size={18} className="text-slate-400" />
            <span>{property.sqft} sqft</span>
          </div>
        </div>
        
        <Link 
          to={`/property/${property.id}`}
          className="mt-auto block text-center py-2 bg-brand-light text-brand-blue font-medium rounded hover:bg-brand-blue hover:text-white transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
