import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Check, ChevronRight, ChevronLeft, Upload, Home, MapPin, Image as ImageIcon } from 'lucide-react';

const PostProperty = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'House',
    price: '',
    location: '',
    beds: '',
    baths: '',
    sqft: '',
    amenities: [],
    imageUrl: ''
  });

  if (!user) {
    return <Navigate to="/login" />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmenityChange = (amenity) => {
    const updatedAmenities = formData.amenities.includes(amenity)
      ? formData.amenities.filter(a => a !== amenity)
      : [...formData.amenities, amenity];
    setFormData({ ...formData, amenities: updatedAmenities });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    alert('Property posted successfully! It is now pending admin approval.');
    navigate('/dashboard');
  };

  const allAmenities = [
    'Air Conditioning', 'Heating', 'Internet', 'Pool', 
    'Garage', 'Garden', 'Security System', 'Balcony', 'Gym'
  ];

  return (
    <div className="bg-brand-light min-h-[calc(100vh-200px)] py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-brand-blue mb-2">Post a Property</h1>
          <p className="text-slate-600">Fill out the details below to list your property on our marketplace.</p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-8 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-10"></div>
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-gold -z-10 transition-all duration-300" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
          
          {[
            { num: 1, label: 'Basic Info', icon: Home },
            { num: 2, label: 'Details', icon: MapPin },
            { num: 3, label: 'Media', icon: ImageIcon }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center gap-2 bg-brand-light cursor-default px-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                step > s.num ? 'bg-brand-gold text-brand-blue' : 
                step === s.num ? 'bg-brand-blue text-white ring-4 ring-blue-100' : 'bg-slate-200 text-slate-500'
              }`}>
                {step > s.num ? <Check size={20} /> : <s.icon size={18} />}
              </div>
              <span className={`text-xs font-semibold uppercase tracking-wide ${step >= s.num ? 'text-brand-blue' : 'text-slate-400'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
          <form onSubmit={handleSubmit}>
            <div className="p-8">
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-xl font-bold text-slate-800 mb-6 border-b pb-2">Basic Information</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Property Title</label>
                    <input 
                      type="text" 
                      name="title"
                      required
                      placeholder="e.g. Modern Minimalist Villa"
                      className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      value={formData.title}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Property Type</label>
                      <select 
                        name="type"
                        required
                        className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-white"
                        value={formData.type}
                        onChange={handleChange}
                      >
                        <option value="House">House</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Villa">Villa</option>
                        <option value="Condo">Condo</option>
                        <option value="Land">Land</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Price ($)</label>
                      <input 
                        type="number" 
                        name="price"
                        required
                        placeholder="e.g. 500000"
                        className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                        value={formData.price}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                    <textarea 
                      name="description"
                      required
                      rows="4"
                      placeholder="Describe your property's best features..."
                      className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      value={formData.description}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
              )}

              {/* Step 2: Location & Size */}
              {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-xl font-bold text-slate-800 mb-6 border-b pb-2">Location & Specifications</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Address / Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-slate-400" size={20} />
                      <input 
                        type="text" 
                        name="location"
                        required
                        placeholder="123 Main St, City, State ZIP"
                        className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                        value={formData.location}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Bedrooms</label>
                      <input 
                        type="number" 
                        name="beds"
                        required
                        min="0"
                        className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                        value={formData.beds}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Bathrooms</label>
                      <input 
                        type="number" 
                        name="baths"
                        required
                        min="0"
                        step="0.5"
                        className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                        value={formData.baths}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Square Feet</label>
                      <input 
                        type="number" 
                        name="sqft"
                        required
                        min="0"
                        className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                        value={formData.sqft}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Media & Amenities */}
              {step === 3 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-xl font-bold text-slate-800 mb-6 border-b pb-2">Media & Amenities</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">Upload Images</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                      <Upload className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                      <p className="text-sm text-slate-600 mb-1"><span className="font-bold text-brand-blue">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-slate-500">SVG, PNG, JPG or GIF (max. 5MB)</p>
                      
                      {/* Using text input for mockup instead of real upload */}
                      <div className="mt-4 text-left">
                        <label className="block text-xs font-semibold text-slate-500 mb-1">Or paste an Image URL (Mockup)</label>
                        <input 
                          type="url" 
                          name="imageUrl"
                          required
                          placeholder="https://images.unsplash.com/..."
                          className="w-full p-2 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue text-sm bg-white"
                          value={formData.imageUrl}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">Amenities</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {allAmenities.map(amenity => (
                        <label key={amenity} className="flex items-center gap-2 cursor-pointer group">
                          <div className="relative flex items-center justify-center w-5 h-5 border border-slate-300 rounded bg-white group-hover:border-brand-blue transition-colors">
                            <input 
                              type="checkbox"
                              className="opacity-0 absolute w-full h-full cursor-pointer"
                              checked={formData.amenities.includes(amenity)}
                              onChange={() => handleAmenityChange(amenity)}
                            />
                            {formData.amenities.includes(amenity) && <Check size={14} className="text-brand-blue" />}
                          </div>
                          <span className="text-sm text-slate-700 group-hover:text-brand-blue">{amenity}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Form Footer */}
            <div className="bg-slate-50 p-6 border-t border-slate-200 flex justify-between items-center">
              {step > 1 ? (
                <button 
                  type="button" 
                  onClick={prevStep}
                  className="flex items-center gap-2 px-6 py-2 border border-slate-300 rounded text-slate-700 font-medium hover:bg-white transition"
                >
                  <ChevronLeft size={18} /> Back
                </button>
              ) : <div></div>}

              {step < 3 ? (
                <button 
                  type="button" 
                  onClick={nextStep}
                  className="flex items-center gap-2 px-6 py-2 bg-brand-blue text-white rounded font-bold hover:bg-blue-800 transition shadow-md"
                >
                  Next Step <ChevronRight size={18} />
                </button>
              ) : (
                <button 
                  type="submit"
                  className="flex items-center gap-2 px-8 py-2 bg-brand-gold text-brand-blue rounded font-bold hover:bg-yellow-400 transition shadow-md"
                >
                  Submit Listing <Check size={18} />
                </button>
              )}
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default PostProperty;
