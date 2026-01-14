
import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  CheckCircle2,
  Mail,
  User,
  MessageSquare,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, TESTIMONIALS, getServiceIcon } from './constants';
import { Page } from './types';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.Home);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ page }: { page: Page }) => (
    <button
      onClick={() => {
        setActivePage(page);
        setIsMobileMenuOpen(false);
      }}
      className={`px-4 py-2 font-orbitron text-sm transition-all duration-300 relative group ${
        activePage === page ? 'text-cyan-400' : 'text-white/70 hover:text-white'
      }`}
    >
      {page}
      <span className={`absolute bottom-0 left-0 h-0.5 bg-cyan-400 transition-all duration-300 ${
        activePage === page ? 'w-full' : 'w-0 group-hover:w-full'
      }`}></span>
    </button>
  );

  return (
    <div className="min-h-screen animate-cosmic-gradient text-slate-200">
      {/* Top Banner */}
      <div className="bg-black/50 backdrop-blur-md border-b border-white/5 py-2 px-4 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-xs sm:text-sm">
          <div className="flex items-center gap-4 text-cyan-400">
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> {BUSINESS_INFO.license}</span>
            <span className="hidden sm:flex items-center gap-1"><Clock className="w-3 h-3" /> {BUSINESS_INFO.hours}</span>
          </div>
          <div className="flex gap-4">
            {BUSINESS_INFO.phones.map(phone => (
              <a key={phone} href={`tel:${phone.replace(/\D/g,'')}`} className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
                <Phone className="w-3 h-3" /> {phone}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-white/10 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-2xl shadow-lg shadow-purple-500/20">
              <img 
                src="https://picsum.photos/seed/rooter/100/100" 
                alt="Logo" 
                className="w-10 h-10 object-cover rounded-xl"
              />
            </div>
            <div>
              <h1 className="font-orbitron font-bold text-lg sm:text-2xl text-white tracking-tighter uppercase leading-none">
                Ideal <span className="text-cyan-400">Rooter</span> & Plumbing
              </h1>
              <p className="text-[10px] text-white/50 font-medium tracking-[0.2em] uppercase hidden sm:block">
                {BUSINESS_INFO.slogan}
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            <NavItem page={Page.Home} />
            <NavItem page={Page.Services} />
            <NavItem page={Page.Testimonials} />
            <NavItem page={Page.Contact} />
            <button className="ml-4 bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 rounded-full font-bold text-sm text-white shadow-lg shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all">
              FREE QUOTE
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden animate-in slide-in-from-right duration-300">
          <button className="absolute top-6 right-6" onClick={() => setIsMobileMenuOpen(false)}><X className="w-8 h-8" /></button>
          <NavItem page={Page.Home} />
          <NavItem page={Page.Services} />
          <NavItem page={Page.Testimonials} />
          <NavItem page={Page.Contact} />
          <button className="bg-gradient-to-r from-cyan-500 to-blue-600 px-10 py-4 rounded-full font-bold text-lg">FREE QUOTE</button>
        </div>
      )}

      {/* Main Content */}
      <main>
        {activePage === Page.Home && <HomePage setActivePage={setActivePage} />}
        {activePage === Page.Services && <ServicesPage />}
        {activePage === Page.Testimonials && <TestimonialsPage />}
        {activePage === Page.Contact && <ContactPage />}
      </main>

      {/* Footer */}
      <footer className="bg-black/80 pt-16 pb-8 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-orbitron font-bold text-white mb-6 uppercase text-sm tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
              About Us
            </h3>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Ideal Rooter & Plumbing LLC is a family owned company. Our entire team is committed to provide friendly and professional service.
            </p>
            <div className="flex gap-4">
              <img src="https://picsum.photos/seed/visa/40/25" alt="Visa" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
              <img src="https://picsum.photos/seed/mc/40/25" alt="MC" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
              <img src="https://picsum.photos/seed/amex/40/25" alt="Amex" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            </div>
          </div>
          <div>
            <h3 className="font-orbitron font-bold text-white mb-6 uppercase text-sm tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
              Service Areas
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm text-white/60">
              {BUSINESS_INFO.serviceAreas.map(area => (
                <li key={area} className="hover:text-cyan-400 transition-colors flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-white/30" /> {area}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-orbitron font-bold text-white mb-6 uppercase text-sm tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Se habla Español
            </h3>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              For free estimates, call us today. We speak Spanish and are ready to assist our community.
            </p>
            <div className="space-y-3">
              {BUSINESS_INFO.phones.map(p => (
                <div key={p} className="flex items-center gap-3 text-cyan-400 font-bold">
                  <Phone className="w-4 h-4" /> {p}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-orbitron font-bold text-white mb-6 uppercase text-sm tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
              Visit Us
            </h3>
            <div className="flex gap-3 text-sm text-white/60 mb-4">
              <MapPin className="w-5 h-5 text-yellow-400 shrink-0" />
              <span>{BUSINESS_INFO.location}<br />Daly City, CA</span>
            </div>
            <div className="flex gap-3 text-sm text-white/60">
              <Clock className="w-5 h-5 text-cyan-400 shrink-0" />
              <span>{BUSINESS_INFO.hours}<br />Mon - Sun</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-white/30 uppercase tracking-[0.2em]">
          <p>© 2024 {BUSINESS_INFO.name}. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Powered by San Francisco Online Marketing</p>
        </div>
      </footer>

      {/* AI Assistant */}
      <AIChatBot />
    </div>
  );
};

const HomePage: React.FC<{ setActivePage: (p: Page) => void }> = ({ setActivePage }) => (
  <div className="animate-in fade-in duration-700">
    {/* Hero Section */}
    <section className="relative min-h-[85vh] flex items-center pt-20 px-4 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-cyan-500/30 text-cyan-400 text-xs font-orbitron font-bold mb-6 animate-bounce">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            24/7 EMERGENCY SERVICE AVAILABLE
          </div>
          <h2 className="text-5xl sm:text-7xl font-orbitron font-bold text-white mb-6 leading-tight">
            Galactic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Precision</span> in Every Pipe.
          </h2>
          <p className="text-lg text-white/70 mb-10 leading-relaxed">
            Ideal Rooter & Plumbing delivers a level of service and professionalism rarely seen anymore. No job is too small, no clog is too deep. We service {BUSINESS_INFO.serviceAreas[0]} to {BUSINESS_INFO.serviceAreas[BUSINESS_INFO.serviceAreas.length-1]} with stellar results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => setActivePage(Page.Contact)}
              className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-orbitron font-bold text-white shadow-2xl shadow-purple-600/20 hover:scale-105 active:scale-95 transition-all group flex items-center justify-center gap-3"
            >
              REQUEST A QUOTE
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href={`tel:${BUSINESS_INFO.phones[0].replace(/\D/g,'')}`}
              className="px-10 py-5 glass rounded-2xl font-orbitron font-bold text-white border-white/20 hover:bg-white/10 transition-all flex items-center justify-center gap-3"
            >
              <Phone className="w-5 h-5 text-cyan-400" />
              CALL NOW
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-orbitron font-bold text-white">15+</span>
              <span className="text-xs text-white/50 uppercase tracking-widest">Years Exp</span>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-orbitron font-bold text-white">5k+</span>
              <span className="text-xs text-white/50 uppercase tracking-widest">Jobs Done</span>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-[2rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative glass rounded-[2rem] p-4 border-white/20">
             <div className="aspect-[4/5] sm:aspect-square relative rounded-2xl overflow-hidden shadow-2xl">
               <img 
                 src="https://picsum.photos/seed/bath/800/800" 
                 alt="Premium Bathroom" 
                 className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-[3s]"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
               <div className="absolute bottom-8 left-8 right-8">
                 <div className="flex items-center gap-2 mb-2">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                 </div>
                 <p className="text-white font-medium italic">"The most professional plumbing team in the Bay Area!"</p>
                 <p className="text-white/50 text-xs mt-2">— Local Customer</p>
               </div>
             </div>
             
             {/* Floating UI Elements */}
             <div className="absolute -top-10 -right-10 glass p-6 rounded-3xl shadow-2xl border-cyan-500/30 animate-float hidden md:block">
               <div className="flex items-center gap-4">
                 <div className="p-3 bg-cyan-500/20 rounded-2xl text-cyan-400">
                    <CheckCircle2 className="w-6 h-6" />
                 </div>
                 <div>
                   <p className="text-xs text-white/50 font-bold">RELIABILITY</p>
                   <p className="text-sm font-orbitron font-bold text-white">99.9% RATING</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>

    {/* Quick Features */}
    <section className="py-24 px-4 bg-black/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass p-10 rounded-[2rem] border-purple-500/20 hover:border-purple-500/50 transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-orbitron font-bold text-white mb-4">Licensed & Bonded</h3>
            <p className="text-white/60 leading-relaxed">
              Fully insured for your peace of mind. We maintain a #917977 license with stellar standing.
            </p>
          </div>
          <div className="glass p-10 rounded-[2rem] border-cyan-500/20 hover:border-cyan-500/50 transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/30">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-orbitron font-bold text-white mb-4">Free Estimates</h3>
            <p className="text-white/60 leading-relaxed">
              No hidden fees, no surprises. We provide transparent, upfront quotes before any work begins.
            </p>
          </div>
          <div className="glass p-10 rounded-[2rem] border-yellow-500/20 hover:border-yellow-500/50 transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-yellow-500/30">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-orbitron font-bold text-white mb-4">Local Experts</h3>
            <p className="text-white/60 leading-relaxed">
              Proudly serving Daly City and the San Francisco area with unmatched local knowledge.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Promo Section */}
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 rounded-[3rem] p-12 relative overflow-hidden shadow-2xl border border-white/10 group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-cyan-400/20 transition-all duration-700"></div>
          <div className="relative z-10 text-center">
            <h2 className="text-4xl sm:text-6xl font-orbitron font-bold text-white mb-6">
              SAVE <span className="text-cyan-400">$50</span> TODAY
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Get $50 off your Heater Installation. Print this page or mention this offer to our technician.
            </p>
            <div className="inline-block p-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl">
              <div className="bg-black/40 backdrop-blur-xl px-12 py-6 rounded-xl border border-dashed border-white/30">
                <p className="text-sm font-bold tracking-[0.3em] uppercase mb-2">PROMO CODE</p>
                <p className="text-3xl font-orbitron font-bold text-cyan-400 tracking-widest">COSMIC50</p>
              </div>
            </div>
            <p className="mt-8 text-xs text-white/40 uppercase tracking-widest">* New customers only. Limited time offer.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const ServicesPage: React.FC = () => (
  <section className="py-32 px-4 animate-in fade-in slide-in-from-bottom duration-700">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl sm:text-6xl font-orbitron font-bold text-white mb-6 uppercase tracking-tight">
          Stellar <span className="text-cyan-400">Services</span>
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          From basic apartment repairs to building-wide upgrades, we deliver professional solutions with futuristic precision.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, idx) => (
          <div key={idx} className="glass p-8 rounded-[2rem] border-white/10 hover:border-cyan-500/50 hover:bg-white/[0.08] transition-all group">
            <div className="w-14 h-14 bg-gradient-to-tr from-cyan-600/20 to-purple-600/20 rounded-xl flex items-center justify-center mb-6 text-cyan-400 group-hover:scale-110 group-hover:text-white group-hover:bg-cyan-500 transition-all duration-500">
              {getServiceIcon(service.icon)}
            </div>
            <h3 className="text-xl font-orbitron font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{service.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {service.description}
            </p>
            <button className="flex items-center gap-2 text-xs font-bold text-cyan-400 group-hover:gap-4 transition-all uppercase tracking-widest">
              Learn More <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Extended Services List */}
      <div className="mt-24 glass p-12 rounded-[3rem] border-purple-500/20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl font-orbitron font-bold text-white mb-8">Residential & Commercial</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Hydro Jetting", "Drain Cleaning", "Grease Traps", 
                "Copper Repiping", "Gas Leaks", "Sewer Ejectors",
                "Video Pipe Inspection", "Rooter Service", "High Pressure Jetting"
              ].map(item => (
                <div key={item} className="flex items-center gap-3 text-white/60 group cursor-default">
                  <div className="w-5 h-5 rounded-full bg-cyan-400/20 flex items-center justify-center group-hover:bg-cyan-400 transition-colors">
                    <CheckCircle2 className="w-3 h-3 text-cyan-400 group-hover:text-white" />
                  </div>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-video shadow-2xl border border-white/10">
            <img 
              src="https://picsum.photos/seed/truck/800/600" 
              alt="Service Truck" 
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent flex items-end p-8">
              <p className="text-white font-orbitron font-bold text-xl uppercase tracking-widest">Equipped for every universe.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TestimonialsPage: React.FC = () => (
  <section className="py-32 px-4 animate-in fade-in slide-in-from-right duration-700">
    <div className="max-w-7xl mx-auto">
       <div className="text-center mb-20">
        <h2 className="text-4xl sm:text-6xl font-orbitron font-bold text-white mb-6 uppercase tracking-tight">
          Customer <span className="text-pink-500">Testimonials</span>
        </h2>
        <div className="flex justify-center gap-2 mb-4">
          {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />)}
        </div>
        <p className="text-white/60">Real feedback from our satisfied planetary residents.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {TESTIMONIALS.map((t, idx) => (
          <div key={idx} className="glass p-10 rounded-[2.5rem] border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2"></div>
            <MessageSquare className="w-12 h-12 text-white/10 absolute top-8 right-8" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
              ))}
            </div>
            
            <p className="text-lg text-white/80 italic leading-relaxed mb-8">
              "{t.text}"
            </p>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-full flex items-center justify-center text-white font-bold font-orbitron">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="font-orbitron font-bold text-white uppercase tracking-wider">{t.name}</p>
                <p className="text-xs text-white/40">{t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Review CTA */}
      <div className="mt-20 text-center">
        <button className="px-12 py-5 bg-white text-black font-orbitron font-bold rounded-full hover:bg-cyan-400 hover:text-white transition-all transform hover:-translate-y-1">
          LEAVE A REVIEW ON GOOGLE
        </button>
      </div>
    </div>
  </section>
);

const ContactPage: React.FC = () => (
  <section className="py-32 px-4 animate-in fade-in slide-in-from-top duration-700">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Info Column */}
        <div className="space-y-12">
          <div>
            <h2 className="text-5xl font-orbitron font-bold text-white mb-6 uppercase">Get in <span className="text-yellow-400">Touch</span></h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Facing a plumbing emergency or planning an upgrade? Our galactic team is ready to assist you in {BUSINESS_INFO.location} and beyond.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-cyan-500/10 rounded-2xl text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-white transition-all">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-white/40 font-bold uppercase tracking-widest mb-1">Call for Estimates</p>
                <div className="space-y-1">
                  {BUSINESS_INFO.phones.map(p => (
                    <p key={p} className="text-xl font-orbitron font-bold text-white hover:text-cyan-400 cursor-pointer transition-colors">{p}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-purple-500/10 rounded-2xl text-purple-400 border border-purple-500/20 group-hover:bg-purple-500 group-hover:text-white transition-all">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-white/40 font-bold uppercase tracking-widest mb-1">Our Service Orbit</p>
                <p className="text-xl font-orbitron font-bold text-white">{BUSINESS_INFO.location}, CA</p>
                <p className="text-sm text-white/50">Servicing SF, Daly City, and San Mateo County</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-pink-500/10 rounded-2xl text-pink-400 border border-pink-500/20 group-hover:bg-pink-500 group-hover:text-white transition-all">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-white/40 font-bold uppercase tracking-widest mb-1">Operational Hours</p>
                <p className="text-xl font-orbitron font-bold text-white">{BUSINESS_INFO.hours}</p>
                <p className="text-sm text-white/50">Monday - Sunday</p>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-[2rem] border-white/5 overflow-hidden shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-700">
            <img src="https://picsum.photos/seed/map/600/400" alt="Map Area" className="w-full h-full object-cover rounded-xl opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="px-6 py-3 bg-black/80 backdrop-blur-md rounded-full border border-white/20 text-xs font-bold font-orbitron">VIEW FULL COVERAGE MAP</div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="glass p-12 rounded-[3rem] border-white/10 shadow-2xl relative z-10">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-purple-600/10 rounded-full blur-[60px] -z-10"></div>
          <h3 className="text-3xl font-orbitron font-bold text-white mb-8 flex items-center gap-3">
             <span className="w-2 h-8 bg-cyan-400 rounded-full"></span>
             Quick Contact
          </h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] ml-2">Your Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input type="text" placeholder="John Smith" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] ml-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  <input type="tel" placeholder="(000) 000-0000" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] ml-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] ml-2">Service Needed</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 appearance-none transition-all">
                <option className="bg-slate-900">General Plumbing</option>
                <option className="bg-slate-900">Sewer Cleaning</option>
                <option className="bg-slate-900">Water Heater</option>
                <option className="bg-slate-900">Emergency Repair</option>
                <option className="bg-slate-900">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] ml-2">Message</label>
              <textarea rows={4} placeholder="Tell us about your project..." className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all resize-none"></textarea>
            </div>

            <button className="w-full py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 rounded-2xl font-orbitron font-bold text-white shadow-2xl shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest">
              Send Mission Details
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

export default App;
