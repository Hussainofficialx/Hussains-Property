import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Home, Search, Heart, MessageSquare, Menu, X, User } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-brand-blue text-white sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
          <Home className="text-brand-gold h-8 w-8" />
          <span>Hussain's <span className="text-brand-gold">Property</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:text-brand-gold transition">Home</Link>
          <Link to="/marketplace" className="hover:text-brand-gold transition flex items-center gap-1">
            <Search className="h-4 w-4" /> Marketplace
          </Link>
          <Link to="/post-property" className="hover:text-brand-gold transition">Post Property</Link>
          
          {user ? (
            <>
              <Link to="/wishlist" className="hover:text-brand-gold transition flex items-center gap-1">
                <Heart className="h-4 w-4" /> Wishlist
              </Link>
              <Link to="/messages" className="hover:text-brand-gold transition flex items-center gap-1">
                <MessageSquare className="h-4 w-4" /> Messages
              </Link>
              <div className="relative group">
                <button className="flex items-center gap-1 hover:text-brand-gold transition focus:outline-none">
                  <User className="h-5 w-5" /> {user.name}
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white text-slate-800 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/dashboard" className="block px-4 py-2 hover:bg-slate-100">Dashboard</Link>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 hover:bg-slate-100 border-t">Logout</button>
                </div>
              </div>
            </>
          ) : (
            <Link to="/login" className="bg-brand-gold text-brand-blue px-4 py-2 rounded-md font-semibold hover:bg-yellow-400 transition">
              Login / Register
            </Link>
          )}
        </nav>

        {/* Mobile menu button */}
        <button className="md:hidden text-white hover:text-brand-gold" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-brand-slate py-4 px-4 flex flex-col gap-4">
          <Link to="/" className="hover:text-brand-gold transition" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/marketplace" className="hover:text-brand-gold transition" onClick={() => setIsMenuOpen(false)}>Marketplace</Link>
          <Link to="/post-property" className="hover:text-brand-gold transition" onClick={() => setIsMenuOpen(false)}>Post Property</Link>
          
          {user ? (
            <>
              <Link to="/wishlist" className="hover:text-brand-gold transition" onClick={() => setIsMenuOpen(false)}>Wishlist</Link>
              <Link to="/messages" className="hover:text-brand-gold transition" onClick={() => setIsMenuOpen(false)}>Messages</Link>
              <Link to="/dashboard" className="hover:text-brand-gold transition" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
              <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="text-left hover:text-brand-gold transition">Logout</button>
            </>
          ) : (
            <Link to="/login" className="text-brand-gold font-semibold" onClick={() => setIsMenuOpen(false)}>Login / Register</Link>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
