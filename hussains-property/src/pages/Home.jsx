import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Home as HomeIcon, Key, TrendingUp, Star } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import PropertyCard from '../components/properties/PropertyCard';

const Home = () => {
  const { properties, loading } = useProperties();
  const featuredProperties = properties.filter(p => p.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex Items-center justify-center">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop")' }}
        >
          <div className="absolute inset-0 bg-brand-blue/60 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 w-full max-w-4xl mx-auto pt-32">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-md">
            Find Your Dream Home with <br />
            <span className="text-brand-gold">Hussain's Property</span>
          </h1>
          <p className="text-xl text-slate-200 mb-10 text-shadow">
            Discover premium listings, connect with top agents, and make your real estate journey seamless.
          </p>
          
          {/* Hero Search Box */}
          <div className="bg-white p-4 rounded-lg shadow-xl flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-3 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Enter Location, City, or Zip" 
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded focus:outline-none focus:border-brand-blue"
              />
            </div>
            <div className="flex-1">
              <select className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:border-brand-blue bg-white">
                <option value="">Property Type</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="condo">Condo</option>
              </select>
            </div>
            <Link 
              to="/marketplace" 
              className="bg-brand-blue text-white px-8 py-2 rounded font-semibold hover:bg-blue-800 transition flex items-center justify-center gap-2"
            >
              <Search size={18} /> Search
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties Horizontal Scroller */}
      <section className="py-20 bg-brand-light">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-brand-blue mb-2">Featured Properties</h2>
              <p className="text-slate-600">Explore our handpicked selections of premium real estate.</p>
            </div>
            <Link to="/marketplace" className="text-brand-gold font-semibold hover:underline flex items-center gap-1">
              View All <TrendingUp size={16} />
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-brand-blue mb-4">How It Works</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-16">
            Buy or sell your property in just a few simple steps. We've made the process straightforward and secure.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                <HomeIcon className="text-brand-gold h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">1. Search/Post Property</h3>
              <p className="text-slate-600">
                Browse through thousands of listings or post your own property with our easy multi-step form.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                <map name="contact-icon">
                  <area shape="rect" coords="0,0,1,1" href="#" />
                </map>
                <Search className="text-brand-blue h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">2. Connect with Owners</h3>
              <p className="text-slate-600">
                Use our secure messaging system to connect directly with property owners or buyers.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                <Key className="text-brand-gold h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">3. Close the Deal</h3>
              <p className="text-slate-600">
                Finalize the paperwork and get the keys to your new dream home securely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-brand-blue py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand-gold rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-white rounded-full opacity-5 blur-2xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to find your perfect place?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have successfully bought, sold, or rented properties using Hussain's Property.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="bg-brand-gold text-brand-blue px-8 py-3 rounded font-bold hover:bg-yellow-400 transition shadow-lg">
              Create an Account
            </Link>
            <Link to="/marketplace" className="bg-white/10 text-white border border-white/30 px-8 py-3 rounded font-bold hover:bg-white/20 transition backdrop-blur-sm">
              Explore Listings
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
