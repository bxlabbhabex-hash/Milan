
import React, { useState } from 'react';
import { EventServiceCategory } from '../../types';

const VendorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'portfolio' | 'bookings' | 'subscription'>('profile');
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Simulated state
  const [businessData, setBusinessData] = useState({
    name: 'Marigold Couture',
    category: EventServiceCategory.APPAREL,
    bio: 'Premier provider of traditional bridal and groom party wear with a focus on silk and heritage embroidery.',
    location: 'Surat, Gujarat',
    image: 'https://images.unsplash.com/photo-1594744803329-a584afbca90f?auto=format&fit=crop&q=80&w=800',
    subscriptionActive: true,
    expiryDate: 'Dec 24, 2025'
  });

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setTimeout(() => setIsUpdating(false), 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24 space-y-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex items-center gap-6">
           <div className="w-20 h-20 rounded-[2rem] overflow-hidden border-2 border-amber-500/30">
              <img src={businessData.image} className="w-full h-full object-cover" alt="Merchant" />
           </div>
           <div>
              <div className="flex items-center gap-3">
                <h2 className="text-4xl font-serif font-bold text-white">{businessData.name}</h2>
                <div className="bg-amber-500/20 border border-amber-500/40 rounded-full px-3 py-1 flex items-center gap-2">
                   <i className="fa-solid fa-crown text-amber-500 text-[10px]"></i>
                   <span className="text-[8px] font-black text-white uppercase tracking-widest">Active Partner</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 mt-2">
                 <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{businessData.category}</span>
                 <span className="text-slate-600">•</span>
                 <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em]">{businessData.location}</span>
              </div>
           </div>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 overflow-x-auto max-w-full">
          {['profile', 'portfolio', 'bookings', 'subscription'].map((tab: any) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-amber-600 text-slate-950 shadow-lg' : 'text-slate-500 hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
           {activeTab === 'profile' && (
             <div className="glass rounded-[3rem] p-10 md:p-16 border-white/5 space-y-10 animate-in slide-in-from-left-4">
                <h3 className="text-2xl font-serif font-bold text-white border-b border-white/5 pb-6">Merchant Identity Refinement</h3>
                <form onSubmit={handleUpdate} className="space-y-8">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-2">Business Title</label>
                        <input 
                          value={businessData.name}
                          onChange={e => setBusinessData({...businessData, name: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-amber-500/40"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-2">Headquarters</label>
                        <input 
                          value={businessData.location}
                          onChange={e => setBusinessData({...businessData, location: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-amber-500/40"
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-2">Artisan Bio</label>
                      <textarea 
                        rows={5}
                        value={businessData.bio}
                        onChange={e => setBusinessData({...businessData, bio: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-amber-500/40 resize-none"
                      />
                   </div>
                   <button 
                     disabled={isUpdating}
                     className="px-12 py-5 rounded-2xl bg-amber-600 text-slate-950 font-black text-[10px] uppercase tracking-[0.4em] hover:bg-amber-400 transition-all shadow-xl shadow-amber-900/20"
                   >
                     {isUpdating ? 'Synchronizing...' : 'Update Merchant Pulse'}
                   </button>
                </form>
             </div>
           )}

           {activeTab === 'portfolio' && (
             <div className="space-y-10 animate-in slide-in-from-left-4">
                <div className="flex justify-between items-center px-4">
                   <h3 className="text-2xl font-serif font-bold text-white tracking-tight">Portfolio Visuals</h3>
                   <button className="bg-white/5 border border-white/10 text-white text-[9px] font-black px-6 py-3 rounded-xl uppercase tracking-widest hover:bg-white/10">Add Artifact</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                   {[1,2,3,4,5].map(i => (
                     <div key={i} className="glass aspect-square rounded-[2rem] overflow-hidden border-white/5 relative group">
                        <img src={`https://picsum.photos/seed/port-${i}/800`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <button className="w-10 h-10 bg-rose-600 text-white rounded-xl flex items-center justify-center hover:scale-110 transition-transform">
                             <i className="fa-solid fa-trash-can"></i>
                           </button>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
           )}

           {activeTab === 'bookings' && (
             <div className="glass rounded-[3rem] p-16 flex flex-col items-center justify-center text-center space-y-6 border-white/5 opacity-50 italic font-serif">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-slate-700 text-3xl mb-4">
                  <i className="fa-solid fa-calendar-check"></i>
                </div>
                <h4 className="text-xl text-slate-400">Booking Stream Dormant</h4>
                <p className="text-xs uppercase tracking-widest text-slate-600">Pending dimensional verification for client requests.</p>
             </div>
           )}

           {activeTab === 'subscription' && (
             <div className="glass rounded-[3rem] p-10 md:p-16 border-white/5 space-y-10 animate-in slide-in-from-left-4">
                <h3 className="text-2xl font-serif font-bold text-white border-b border-white/5 pb-6">Subscription Management</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="bg-amber-600/10 border border-amber-600/30 p-8 rounded-[2.5rem] relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-6 opacity-10">
                        <i className="fa-solid fa-crown text-5xl text-amber-500"></i>
                      </div>
                      <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-2">Current Tier</p>
                      <h4 className="text-3xl font-serif font-bold text-white mb-6">Elite Artisan</h4>
                      <div className="space-y-2">
                         <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 uppercase">
                            <span>Status</span>
                            <span className="text-emerald-500">Active</span>
                         </div>
                         <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 uppercase">
                            <span>Annual Charge</span>
                            <span className="text-white">₹7,999 INR</span>
                         </div>
                         <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 uppercase">
                            <span>Next Renewal</span>
                            <span className="text-white">{businessData.expiryDate}</span>
                         </div>
                      </div>
                   </div>
                   
                   <div className="glass p-8 rounded-[2.5rem] border-white/5 flex flex-col justify-center space-y-6">
                      <p className="text-xs text-slate-400 leading-relaxed italic">
                        "Your subscription covers priority discovery and AI matchmaking. All payments are processed through secure end-to-end encrypted gateways."
                      </p>
                      <button className="w-full py-4 rounded-xl border border-white/10 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] hover:text-white hover:bg-white/5 transition-all">
                        Download Last Invoice
                      </button>
                      <button className="w-full py-4 rounded-xl border border-rose-500/20 text-[9px] font-black text-rose-500 uppercase tracking-[0.2em] hover:bg-rose-600 hover:text-white transition-all">
                        Cancel Subscription
                      </button>
                   </div>
                </div>
             </div>
           )}
        </div>

        <aside className="lg:col-span-4 space-y-10">
           <div className="glass p-10 rounded-[3rem] border-white/5 space-y-8">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] border-b border-white/10 pb-4">Merchant Stats</h4>
              {[
                { l: 'Arrangement Views', v: '842', i: 'fa-eye', c: 'text-amber-500' },
                { l: 'Inquiry Threads', v: '15', i: 'fa-comments', c: 'text-sky-500' },
                { l: 'Verified Artifacts', v: '12', i: 'fa-certificate', c: 'text-emerald-500' }
              ].map(stat => (
                <div key={stat.l} className="flex justify-between items-center group">
                   <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center"><i className={`fa-solid ${stat.i} ${stat.c} text-sm`}></i></div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.l}</span>
                   </div>
                   <span className="text-xl font-bold text-white">{stat.v}</span>
                </div>
              ))}
           </div>
           
           <div className="glass p-10 rounded-[3rem] border-amber-500/20 bg-amber-500/5 text-center">
              <i className="fa-solid fa-star text-amber-500 text-3xl mb-6 animate-pulse"></i>
              <h4 className="text-xl font-bold text-white mb-2">Partner Prestige</h4>
              <p className="text-[9px] font-black text-amber-500 uppercase tracking-[0.3em] mb-4">Subscription Paid: ₹7,999</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-8 italic">"Your Elite status is secured until the end of this calendar cycle."</p>
              <button className="w-full py-4 rounded-2xl bg-white text-slate-950 font-black text-[10px] uppercase tracking-[0.3em] hover:bg-amber-400 transition-all">Extend Partner Cycle</button>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default VendorDashboard;
