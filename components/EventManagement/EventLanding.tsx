
import React from 'react';
import { EventServiceCategory } from '../../types';

interface ServiceCardProps {
  category: EventServiceCategory;
  image: string;
  icon: string;
  count: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ category, image, icon, count }) => (
  <div className="glass rounded-[3rem] p-3 group cursor-pointer hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden border-white/5">
    <div className="relative h-64 rounded-[2.5rem] overflow-hidden">
      <img src={image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={category} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      <div className="absolute bottom-6 left-8">
        <div className="flex items-center space-x-3 text-amber-500 mb-2">
           <i className={`fa-solid ${icon} text-lg`}></i>
           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60">{count} Providers</span>
        </div>
        <h3 className="text-2xl font-serif font-bold text-white tracking-tight">{category}</h3>
      </div>
    </div>
  </div>
);

const EventLanding: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const categories = [
    { 
      name: EventServiceCategory.APPAREL, 
      img: 'https://images.unsplash.com/photo-1594744803329-a584afbca90f?auto=format&fit=crop&q=80&w=800', 
      icon: 'fa-shirt', 
      count: 42 
    },
    { 
      name: EventServiceCategory.FLORAL, 
      img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', 
      icon: 'fa-seedling', 
      count: 18 
    },
    { 
      name: EventServiceCategory.DECOR, 
      img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', 
      icon: 'fa-wand-magic-sparkles', 
      count: 25 
    },
    { 
      name: EventServiceCategory.TENT, 
      img: 'https://images.unsplash.com/photo-1549412640-0f21e33116a4?auto=format&fit=crop&q=80&w=800', 
      icon: 'fa-campground', 
      count: 12 
    },
    { 
      name: EventServiceCategory.RECEPTION, 
      img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800', 
      icon: 'fa-utensils', 
      count: 31 
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24 space-y-16 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="max-w-2xl space-y-6 text-center md:text-left">
           <div className="inline-flex items-center space-x-3 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full">
              <i className="fa-solid fa-gem text-amber-500 text-xs animate-pulse"></i>
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-500">Curated Wedding Arrangements</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight leading-tight">Elite Event Ecosystem</h1>
           <p className="text-slate-400 text-lg md:text-xl font-light italic leading-relaxed">
             "From bespoke bridal couture to palace structures, discover the artisans who turn dreams into dimensional reality."
           </p>
        </div>
        <div className="shrink-0">
           <button 
             onClick={() => onNavigate('event-auth')}
             className="glass px-10 py-5 rounded-3xl border-amber-500/30 text-amber-500 font-black text-[11px] uppercase tracking-[0.4em] hover:bg-amber-600 hover:text-white transition-all shadow-2xl shadow-amber-900/10"
           >
             Join as Service Provider
           </button>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, i) => (
          <ServiceCard key={i} category={cat.name} image={cat.img} icon={cat.icon} count={cat.count} />
        ))}
        
        <div className="glass rounded-[3rem] p-10 flex flex-col items-center justify-center text-center space-y-6 border-dashed border-white/10 group cursor-pointer hover:border-amber-500/50 transition-all">
           <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-slate-700 text-2xl group-hover:text-amber-500 transition-colors">
             <i className="fa-solid fa-map-location-dot"></i>
           </div>
           <h4 className="text-xl font-bold text-white">Find Nearby Localities</h4>
           <p className="text-xs text-slate-500 leading-relaxed uppercase tracking-widest">Enable geolocation to browse verified vendors within your immediate vicinity.</p>
           <button className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em] hover:text-white transition-colors">Enable Location Pulse</button>
        </div>
      </section>

      <section className="glass p-12 md:p-20 rounded-[4rem] border-white/5 relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 transition-transform duration-1000 group-hover:rotate-45">
            <i className="fa-solid fa-ring text-9xl text-amber-500"></i>
         </div>
         <div className="max-w-xl space-y-8 relative z-10">
            <h2 className="text-4xl font-serif font-bold text-white">Bespoke Concierge</h2>
            <p className="text-slate-400 leading-relaxed">
              Struggling to align the elements? Our AI-driven event architects can curate a complete arrangement package tailored to your spiritual and cultural preferences.
            </p>
            <button className="bg-amber-600 text-slate-950 px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-amber-400 transition-all shadow-xl shadow-amber-900/20">
              Initialize Architect
            </button>
         </div>
      </section>
    </div>
  );
};

export default EventLanding;
