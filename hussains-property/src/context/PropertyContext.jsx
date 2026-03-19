import React, { createContext, useContext, useState, useEffect } from 'react';

const PropertyContext = createContext();

export const useProperties = () => useContext(PropertyContext);

const mockProperties = [
  {
    id: 1,
    title: "Luxury Villa in Beverly Hills",
    price: 4500000,
    location: "Beverly Hills, CA",
    type: "Villa",
    sqft: 5200,
    beds: 5,
    baths: 6,
    imageUrl: "https://images.unsplash.com/photo-1613490908736-5412957bd408?q=80&w=800&auto=format&fit=crop",
    featured: true
  },
  {
    id: 2,
    title: "Modern Downtown Apartment",
    price: 850000,
    location: "Downtown LA, CA",
    type: "Apartment",
    sqft: 1200,
    beds: 2,
    baths: 2,
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
    featured: true
  },
  {
    id: 3,
    title: "Cozy Suburban Home",
    price: 650000,
    location: "Pasadena, CA",
    type: "House",
    sqft: 1800,
    beds: 3,
    baths: 2.5,
    imageUrl: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?q=80&w=800&auto=format&fit=crop",
    featured: false
  }
];

export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setProperties(mockProperties);
      setLoading(false);
    }, 500);

    const storedWishlist = localStorage.getItem('hussain_wishlist');
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
  }, []);

  const toggleWishlist = (propertyId) => {
    setWishlist(prev => {
      const newWishlist = prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId];
      
      localStorage.setItem('hussain_wishlist', JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  return (
    <PropertyContext.Provider value={{ properties, wishlist, loading, toggleWishlist }}>
      {children}
    </PropertyContext.Provider>
  );
};
