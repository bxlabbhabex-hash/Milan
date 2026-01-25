
import React from 'react';

const ContactUs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-left-8 duration-1000">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 space-y-12">
          <div>
            <h1 className="text-5xl font-serif font-bold text-white mb-6">Contact Advisory</h1>
            <p className="text-slate-400 leading-relaxed text-lg">Our elite consultants are available 24/7 to assist with your journey to discovery.</p>
          </div>

          <div className="space-y-6">
            {[
              { icon: "fa-headset", label: "24/7 Concierge", val: "+91 1800-MILAN-UNION" },
              { icon: "fa-envelope-open-text", label: "Support Nexus", val: "care@milan.com" },
              { icon: "fa-location-dot", label: "Global HQ", val: "Level 42, Celestial Towers, Milan" }
            ].map(item => (
              <div key={item.label} className="glass p-6 rounded-2xl flex items-center space-x-6 border border-white/5 group hover:border-rose-500/30 transition-all">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-rose-500 text-xl group-hover:bg-rose-500 group-hover:text-white transition-all">
                   <i className={`fa-solid ${item.icon}`}></i>
                </div>
                <div>
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                   <p className="text-white font-bold">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="glass p-12 rounded-[4rem] border border-white/5 shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-white mb-8">Secure Inquiry Transmission</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Full Identity</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Communication Channel</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40" placeholder="email@address.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Your Message</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-rose-500/40 resize-none" placeholder="How can we facilitate your destiny?"></textarea>
              </div>
              <button className="w-full bg-rose-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-rose-600/20 hover:scale-[1.02] active:scale-95 transition-all text-[10px] uppercase tracking-[0.4em]">Send Transmission</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
