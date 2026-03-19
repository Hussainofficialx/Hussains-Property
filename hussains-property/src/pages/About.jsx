import React from 'react';
import { Target, Shield, Users, Trophy } from 'lucide-react';

const About = () => {
  return (
    <div className="font-sans">
      {/* Hero */}
      <section className="bg-brand-blue text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand-gold rounded-full opacity-10 blur-3xl"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Hussain's Property</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Redefining the real estate experience through innovation, transparency, and unparalleled service.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl font-bold text-brand-blue mb-6">Our Mission</h2>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            "To connect people with their perfect spaces by providing a seamless, transparent, and trustworthy real estate platform. We believe that finding a home should be an exciting journey, not a stressful process."
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-brand-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-brand-blue mb-16">Our Core Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Trust & Transparency', desc: 'Secure transactions and verified listings you can depend on.' },
              { icon: Target, title: 'Client First', desc: 'Every feature we build is designed with our users in mind.' },
              { icon: Users, title: 'Community', desc: 'Fostering connections between buyers, sellers, and agents.' },
              { icon: Trophy, title: 'Excellence', desc: 'Striving for the highest standards in everything we do.' }
            ].map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform duration-300">
                <div className="w-16 h-16 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-6">
                  <v.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{v.title}</h3>
                <p className="text-slate-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team (Mock) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-brand-blue mb-16">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              { name: 'Michael Hussain', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop' },
              { name: 'Sarah Jenkins', role: 'Head of Product', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop' },
              { name: 'David Chen', role: 'Chief Technology Officer', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop' }
            ].map((member, i) => (
              <div key={i} className="text-center group">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 border-4 border-slate-100 group-hover:border-brand-gold transition-colors duration-300">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">{member.name}</h3>
                <p className="text-brand-blue font-medium mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
