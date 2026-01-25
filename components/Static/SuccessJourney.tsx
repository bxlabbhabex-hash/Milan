
import React from 'react';

const SuccessJourney: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-right-8 duration-1000">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-serif font-bold text-white mb-6">Journey to Eternal Union</h1>
        <p className="text-slate-400 font-serif italic text-lg">Real stories of souls aligned by destiny and data.</p>
      </div>

      <div className="space-y-12 relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-rose-600/0 via-rose-600/50 to-rose-600/0 hidden md:block"></div>
        
        {[
          { date: "Oct 2023", title: "The First Spark", desc: "Arjun and Ananya connected via dimensional matching.", icon: "fa-bolt" },
          { date: "Dec 2023", title: "Deep Alignment", desc: "Shared values in culture and growth solidified their bond.", icon: "fa-comments" },
          { date: "Mar 2024", title: "The Union", desc: "A celestial wedding celebrated in Mumbai.", icon: "fa-ring" }
        ].map((event, i) => (
          <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="flex-1 text-center md:text-left">
              <div className={`glass p-8 rounded-[2.5rem] border border-white/5 relative ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                 <span className="text-[10px] font-black text-rose-500 uppercase tracking-[0.4em] mb-2 block">{event.date}</span>
                 <h3 className="text-xl font-bold text-white mb-4">{event.title}</h3>
                 <p className="text-sm text-slate-400 leading-relaxed">{event.desc}</p>
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xl z-10 relative">
               <i className={`fa-solid ${event.icon}`}></i>
            </div>
            <div className="flex-1 hidden md:block"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuccessJourney;
