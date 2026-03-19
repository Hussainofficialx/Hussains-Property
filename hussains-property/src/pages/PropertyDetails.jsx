import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, Heart, Share2, Mail, Phone, Calendar, CheckCircle2, ChevronLeft } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';

const PropertyDetails = () => {
  const { id } = useParams();
  const { properties, loading, wishlist, toggleWishlist } = useProperties();
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState('');

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
      </div>
    );
  }

  const property = properties.find(p => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Property Not Found</h2>
        <Link to="/marketplace" className="text-brand-blue hover:underline">Return to Marketplace</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(property.id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    setShowModal(false);
    setMessage('');
  };

  return (
    <div className="bg-brand-light min-h-screen pb-16">
      <div className="bg-brand-blue text-white py-4 shadow-inner">
        <div className="container mx-auto px-4">
          <Link to="/marketplace" className="flex items-center gap-1 text-slate-300 hover:text-white transition w-fit">
            <ChevronLeft size={16} /> Back to Search Results
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-brand-gold text-brand-blue px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                For Sale
              </span>
              <span className="text-slate-500 font-medium">Property ID: #{property.id}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-2">{property.title}</h1>
            <p className="flex items-center text-slate-600 text-lg">
              <MapPin size={20} className="mr-1 text-brand-gold" /> {property.location}
            </p>
          </div>
          
          <div className="text-left md:text-right">
            <p className="text-4xl font-bold text-brand-blue mb-3">{formatPrice(property.price)}</p>
            <div className="flex gap-3">
              <button 
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-md shadow-sm hover:bg-slate-50 transition text-slate-700"
                onClick={() => alert("Copied to clipboard!")}
              >
                <Share2 size={18} /> Share
              </button>
              {user && (
                <button 
                  onClick={() => toggleWishlist(property.id)}
                  className={`flex items-center gap-2 px-4 py-2 border rounded-md shadow-sm transition ${
                    isWishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Heart size={18} className={isWishlisted ? "fill-current" : ""} /> 
                  {isWishlisted ? 'Saved' : 'Save'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column (Images, Details) */}
          <div className="lg:w-2/3 space-y-8">
            {/* Image Gallery */}
            <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100">
              <div className="h-96 md:h-[500px] rounded-lg overflow-hidden relative mb-2">
                <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-2 h-24">
                <img src={property.imageUrl} alt="Thumbnail 1" className="w-full h-full object-cover rounded cursor-pointer opacity-100 border-2 border-brand-blue" />
                <div className="bg-slate-200 rounded animate-pulse cursor-pointer"></div>
                <div className="bg-slate-200 rounded animate-pulse cursor-pointer"></div>
                <div className="bg-slate-200 rounded cursor-pointer flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition flex items-center justify-center">
                    <span className="text-white font-medium">+12 Photos</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex justify-between divide-x divide-slate-100 text-center">
              <div className="flex-1 px-4">
                <Bed size={24} className="mx-auto mb-2 text-brand-gold" />
                <p className="text-2xl font-bold text-slate-800">{property.beds}</p>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Bedrooms</p>
              </div>
              <div className="flex-1 px-4">
                <Bath size={24} className="mx-auto mb-2 text-brand-gold" />
                <p className="text-2xl font-bold text-slate-800">{property.baths}</p>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Bathrooms</p>
              </div>
              <div className="flex-1 px-4">
                <Square size={24} className="mx-auto mb-2 text-brand-gold" />
                <p className="text-2xl font-bold text-slate-800">{property.sqft.toLocaleString()}</p>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Square Feet</p>
              </div>
              <div className="flex-1 px-4 hidden sm:block">
                <Calendar size={24} className="mx-auto mb-2 text-brand-gold" />
                <p className="text-2xl font-bold text-slate-800">2018</p>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Year Built</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">Property Description</h3>
              <div className="prose text-slate-600 max-w-none">
                <p className="mb-4">
                  Experience luxury living in this stunning {property.type.toLowerCase()} located in the heart of {property.location.split(',')[0]}. 
                  This exceptional property features modern architecture with premium finishes throughout its {property.sqft} sqft of living space.
                </p>
                <p className="mb-4">
                  The open-concept floor plan seamlessly connects the gourmet chef's kitchen, complete with high-end stainless steel appliances and an oversized quartz island, 
                  to the spacious living area featuring a custom fireplace and floor-to-ceiling windows that flood the space with natural light.
                </p>
                <p>
                  The master suite is a true retreat, offering a walk-in closet and a spa-like en-suite bathroom with a soaking tub and dual vanities. 
                  Step outside to your private backyard oasis, perfect for entertaining or relaxing after a long day. 
                  This home is conveniently located just minutes away from top-rated schools, shopping, and dining.
                </p>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {['Air Conditioning', 'Heating', 'Internet', 'Pool', 'Garage', 'Garden', 'Security System', 'Balcony', 'Gym'].map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={18} className="text-brand-gold" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">Location</h3>
              <p className="text-slate-600 mb-4">{property.location}</p>
              <div className="w-full h-80 bg-slate-200 rounded-lg overflow-hidden relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-50"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <MapPin size={48} className="text-brand-blue mb-2 drop-shadow-md" />
                  <span className="bg-white px-4 py-2 rounded shadow-md font-bold text-slate-800">Map View (Placeholder)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Contact) */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-sm border border-brand-blue sticky top-24 overflow-hidden">
              <div className="bg-brand-blue p-6 text-center text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
                <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 border-4 border-brand-gold overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop" alt="Agent" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold">Michael Sterling</h3>
                <p className="text-blue-200 font-medium">Senior Listing Agent</p>
                <div className="flex justify-center gap-4 mt-4">
                  <div className="flex flex-col items-center">
                    <span className="font-bold">4.9</span>
                    <span className="text-xs text-blue-200 uppercase">Rating</span>
                  </div>
                  <div className="w-px h-8 bg-blue-400"></div>
                  <div className="flex flex-col items-center">
                    <span className="font-bold">120+</span>
                    <span className="text-xs text-blue-200 uppercase">Sales</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4 mb-6 text-sm text-slate-600">
                  <div className="flex items-center gap-3 bg-slate-50 p-3 rounded">
                    <Phone size={18} className="text-brand-gold shrink-0" />
                    <span className="font-medium">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-50 p-3 rounded">
                    <Mail size={18} className="text-brand-gold shrink-0" />
                    <span className="font-medium">michael@hussainsproperty.com</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => setShowModal(true)}
                  className="w-full bg-brand-gold hover:bg-yellow-400 text-brand-blue font-bold py-3 px-4 rounded transition-colors shadow-md"
                >
                  Contact Agent
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Contact Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden">
            <div className="bg-brand-blue p-4 flex justify-between items-center text-white">
              <h3 className="font-bold text-lg">Contact Agent</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-white hover:text-brand-gold transition-colors"
              >
                &times; Close
              </button>
            </div>
            <div className="p-6">
              <form onSubmit={handleContactSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                    <input type="text" required className="w-full p-2 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" defaultValue={user ? user.name : ''} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone / Email</label>
                    <input type="text" required className="w-full p-2 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" defaultValue={user ? user.email : ''} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea 
                      required 
                      rows="4" 
                      className="w-full p-2 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={`I'm interested in ${property.title}...`}
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full bg-brand-blue hover:bg-blue-800 text-white font-bold py-3 px-4 rounded transition-colors">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetails;
