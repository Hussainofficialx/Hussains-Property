import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white pt-12 pb-6">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Brand */}
        <div>
          <Link to="/" className="text-2xl font-bold flex items-center gap-2 mb-4">
            <Home className="text-brand-gold h-6 w-6" />
            <span>Hussain's <span className="text-brand-gold">Property</span></span>
          </Link>
          <p className="text-slate-300 text-sm mb-4">
            Premium real estate platform connecting buyers, sellers, and agents across top locations.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-brand-gold hover:text-white transition"><Facebook size={20} /></a>
            <a href="#" className="text-brand-gold hover:text-white transition"><Twitter size={20} /></a>
            <a href="#" className="text-brand-gold hover:text-white transition"><Instagram size={20} /></a>
            <a href="#" className="text-brand-gold hover:text-white transition"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-brand-gold">Quick Links</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/marketplace" className="hover:text-white transition">Marketplace</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-brand-gold">Resources</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li><Link to="/post-property" className="hover:text-white transition">Post a Property</Link></li>
            <li><Link to="/login" className="hover:text-white transition">Dashboard login</Link></li>
            <li><Link to="#" className="hover:text-white transition">Terms of Service</Link></li>
            <li><Link to="#" className="hover:text-white transition">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-brand-gold">Contact Info</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-gold shrink-0 mt-0.5" />
              <span>123 Real Estate Blvd, Suite 100, Beverly Hills, CA 90210</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-gold shrink-0" />
              <span>+1 (800) 555-0199</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-gold shrink-0" />
              <span>contact@hussainsproperty.com</span>
            </li>
          </ul>
        </div>

      </div>
      
      <div className="container mx-auto px-4 pt-6 border-t border-slate-700 text-center text-sm text-slate-400">
        <p>&copy; {new Date().getFullYear()} Hussain's Property. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
