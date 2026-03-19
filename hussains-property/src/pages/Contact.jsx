import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  return (
    <div className="bg-brand-light min-h-[calc(100vh-100px)] py-12 md:py-24 font-sans">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="mb-16 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-brand-blue mb-4">Get in Touch</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have questions about a property, need help with your account, or want to partner with us? Our team is here to help.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Contact Information */}
          <div className="lg:w-1/3">
            <div className="bg-brand-blue text-white rounded-2xl p-8 shadow-xl h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mt-10 -mr-10 blur-xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-gold opacity-10 rounded-full -mb-20 -ml-20 blur-2xl"></div>
              
              <h2 className="text-2xl font-bold mb-8 relative z-10">Contact Information</h2>
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-800 p-3 rounded-full shrink-0">
                    <MapPin className="text-brand-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1 text-slate-200">Head Office</h3>
                    <p className="text-slate-300 leading-relaxed">
                      123 Real Estate Blvd<br />
                      Suite 100<br />
                      Beverly Hills, CA 90210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-800 p-3 rounded-full shrink-0">
                    <Phone className="text-brand-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1 text-slate-200">Phone</h3>
                    <p className="text-slate-300 mb-1">Sales: +1 (800) 555-0199</p>
                    <p className="text-slate-300">Support: +1 (800) 555-0198</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-800 p-3 rounded-full shrink-0">
                    <Mail className="text-brand-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1 text-slate-200">Email</h3>
                    <p className="text-slate-300 mb-1">contact@hussainsproperty.com</p>
                    <p className="text-slate-300">support@hussainsproperty.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-12 h-full">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500 py-12">
                  <CheckCircle2 size={80} className="text-green-500 mb-6" />
                  <h2 className="text-3xl font-bold text-slate-800 mb-4">Message Sent!</h2>
                  <p className="text-slate-600 text-lg max-w-md mx-auto mb-8">
                    Thank you for reaching out. We have received your message and our team will get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="bg-brand-blue text-white px-8 py-3 rounded-md font-bold hover:bg-blue-800 transition"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-500">
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Send us a message</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Your Name *</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                    <input 
                      type="text" 
                      name="subject"
                      className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Message *</label>
                    <textarea 
                      name="message"
                      required
                      rows="5"
                      className="w-full p-3 border border-slate-300 rounded focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-colors resize-none"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={!formData.name || !formData.email || !formData.message}
                    className="w-full md:w-auto px-10 py-4 bg-brand-gold text-brand-blue font-bold rounded-md hover:bg-yellow-400 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Send Message <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Contact;
