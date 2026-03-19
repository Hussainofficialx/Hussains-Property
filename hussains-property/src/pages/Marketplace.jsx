import React, { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import PropertyCard from '../components/properties/PropertyCard';

const Marketplace = () => {
  const { properties, loading } = useProperties();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    minPrice: '',
    maxPrice: '',
    minSqft: '',
    beds: 'all'
  });

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredProperties = properties.filter(p => {
    // Search by title or location
    const searchMatch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        p.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Type filter
    const typeMatch = filters.type === 'all' || p.type.toLowerCase() === filters.type.toLowerCase();
    
    // Price filter
    const minPriceMatch = !filters.minPrice || p.price >= parseInt(filters.minPrice);
    const maxPriceMatch = !filters.maxPrice || p.price <= parseInt(filters.maxPrice);
    
    // Sqft filter
    const sqftMatch = !filters.minSqft || p.sqft >= parseInt(filters.minSqft);
    
    // Beds filter
    const bedsMatch = filters.beds === 'all' || p.beds >= parseInt(filters.beds);

    return searchMatch && typeMatch && minPriceMatch && maxPriceMatch && sqftMatch && bedsMatch;
  });

  return (
    <div className="bg-brand-light min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-brand-blue mb-8">Property Marketplace</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-1/4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-24">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                <Filter className="text-brand-gold h-5 w-5" />
                <h2 className="text-xl font-bold text-slate-800">Filters</h2>
              </div>

              <div className="space-y-6">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Search Location/Keyword</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="e.g. Beverly Hills" 
                      className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-md focus:ring-brand-blue focus:border-brand-blue"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Property Type</label>
                  <select 
                    name="type"
                    className="w-full p-2 border border-slate-300 rounded-md focus:ring-brand-blue focus:border-brand-blue bg-white"
                    value={filters.type}
                    onChange={handleFilterChange}
                  >
                    <option value="all">All Types</option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                    <option value="condo">Condo</option>
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Price Range ($)</label>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      name="minPrice"
                      placeholder="Min" 
                      className="w-1/2 p-2 border border-slate-300 rounded-md focus:ring-brand-blue focus:border-brand-blue"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                    />
                    <input 
                      type="number" 
                      name="maxPrice"
                      placeholder="Max" 
                      className="w-1/2 p-2 border border-slate-300 rounded-md focus:ring-brand-blue focus:border-brand-blue"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                    />
                  </div>
                </div>

                {/* Beds */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Bedrooms</label>
                  <select 
                    name="beds"
                    className="w-full p-2 border border-slate-300 rounded-md focus:ring-brand-blue focus:border-brand-blue bg-white"
                    value={filters.beds}
                    onChange={handleFilterChange}
                  >
                    <option value="all">Any</option>
                    <option value="1">1+ Beds</option>
                    <option value="2">2+ Beds</option>
                    <option value="3">3+ Beds</option>
                    <option value="4">4+ Beds</option>
                    <option value="5">5+ Beds</option>
                  </select>
                </div>

                {/* Sqft */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Minimum Square Footage</label>
                  <input 
                    type="number" 
                    name="minSqft"
                    placeholder="e.g. 1500" 
                    className="w-full p-2 border border-slate-300 rounded-md focus:ring-brand-blue focus:border-brand-blue"
                    value={filters.minSqft}
                    onChange={handleFilterChange}
                  />
                </div>

                <button 
                  className="w-full py-2 bg-brand-light text-brand-blue border border-brand-blue rounded-md font-medium hover:bg-brand-blue hover:text-white transition"
                  onClick={() => {
                    setSearchTerm('');
                    setFilters({ type: 'all', minPrice: '', maxPrice: '', minSqft: '', beds: 'all' });
                  }}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Main Grid */}
          <main className="lg:w-3/4">
            {/* Top Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center mb-6">
              <span className="text-slate-600 font-medium">
                {filteredProperties.length} Properties Found
              </span>
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-600">Sort By:</label>
                <select className="p-2 border border-slate-300 rounded-md focus:ring-brand-blue focus:border-brand-blue bg-white text-sm">
                  <option>Featured First</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Listings</option>
                </select>
              </div>
            </div>

            {/* Properties Grid */}
            {loading ? (
              <div className="flex justify-center items-center py-20">
                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProperties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-xl text-center border border-slate-100 pb-20 pt-20">
                <div className="mx-auto w-24 h-24 bg-brand-light rounded-full flex items-center justify-center mb-6 text-slate-300">
                  <Search size={48} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">No properties found</h3>
                <p className="text-slate-500 max-w-md mx-auto">
                  We couldn't find any properties matching your current filters. Try adjusting your search criteria.
                </p>
                <button 
                  className="mt-6 px-6 py-2 bg-brand-blue text-white rounded font-medium hover:bg-blue-800 transition"
                  onClick={() => {
                    setSearchTerm('');
                    setFilters({ type: 'all', minPrice: '', maxPrice: '', minSqft: '', beds: 'all' });
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
