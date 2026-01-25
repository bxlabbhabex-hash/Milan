
import React, { useState } from 'react';

interface UserData {
  name: string;
  email: string;
  mobile: string;
}

const VIPConsultationPage: React.FC = () => {
  const [view, setView] = useState<'login' | 'signup' | 'dashboard'>('login');
  const [formData, setFormData] = useState<UserData>({ name: '', email: '', mobile: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeUser, setActiveUser] = useState<UserData | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setActiveUser(formData);
      setView('dashboard');
    }, 1500);
  };

  const renderForm = (type: 'login' | 'signup') => (
    <div className="max-w-md w-full glass rounded-[3rem] p-10 md:p-14 border border-white/10 shadow-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-rose-600/20 border border-rose-500/30 rounded-2xl flex items-center justify-center text-rose-500 text-2xl mx-auto mb-6 shadow-xl">
          <i className={`fa-solid ${type === 'login' ? 'fa-id-badge' : 'fa-user-plus'}`}></i>
        </div>
        <h2 className="text-3xl font-serif font-bold text-white mb-2">{type === 'login' ? 'VIP Access' : 'Register for VIP'}</h2>
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">Exclusive Personal Consultation</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {type === 'signup' && (
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Full Identity</label>
            <input 
              required 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Your Name" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-rose-500/40" 
            />
          </div>
        )}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Email Address</label>
          <input 
            required 
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="email@address.com" 
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-rose-500/40" 
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Mobile Pulse</label>
          <input 
            required 
            type="tel" 
            value={formData.mobile}
            onChange={(e) => setFormData({...formData, mobile: e.target.value})}
            placeholder="+91 98765 43210" 
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-rose-500/40" 
          />
        </div>

        <button 
          disabled={isSubmitting}
          type="submit" 
          className="w-full bg-rose-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-rose-900/40 uppercase text-[10px] tracking-[0.4em] hover:bg-rose-500 transition-all flex items-center justify-center gap-4"
        >
          {isSubmitting ? <i className="fa-solid fa-circle-notch animate-spin"></i> : type === 'login' ? 'Authenticate Access' : 'Join Elite Circle'}
        </button>
      </form>

      <div className="mt-10 text-center">
        <button 
          onClick={() => setView(type === 'login' ? 'signup' : 'login')}
          className="text-[9px] font-black text-slate-500 uppercase tracking-widest hover:text-rose-400 transition-colors"
        >
          {type === 'login' ? "New to VIP? Create Membership" : "Already a VIP? Access Terminal"}
        </button>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="max-w-7xl w-full mx-auto space-y-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-tr from-rose-600 to-rose-400 rounded-3xl flex items-center justify-center text-white text-3xl shadow-2xl">
            <i className="fa-solid fa-crown"></i>
          </div>
          <div>
            <h2 className="text-4xl font-serif font-bold text-white">Elite Dashboard</h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Welcome back, {activeUser?.name || 'VIP Member'}</p>
          </div>
        </div>
        <div className="flex gap-4">
           <button onClick={() => setView('login')} className="glass px-8 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-600 hover:text-white transition-all">
             Power Off
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Statistics Area */}
        <div className="lg:col-span-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { l: 'Assigned Advisors', v: '2', i: 'fa-user-tie', c: 'text-sky-400' },
              { l: 'Upcoming Calls', v: '1', i: 'fa-calendar-check', c: 'text-emerald-400' },
              { l: 'Secure Files', v: '12', i: 'fa-folder-open', c: 'text-amber-400' }
            ].map(stat => (
              <div key={stat.l} className="glass p-8 rounded-[2.5rem] border-white/5 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
                   <i className={`fa-solid ${stat.i} text-5xl`}></i>
                 </div>
                 <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">{stat.l}</p>
                 <p className="text-3xl font-bold text-white">{stat.v}</p>
              </div>
            ))}
          </div>

          <div className="glass rounded-[3.5rem] p-10 md:p-16 border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 blur-[100px] rounded-full"></div>
             <h3 className="text-2xl font-serif font-bold text-white mb-8">Next Dimensional Sync</h3>
             <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-rose-500/30">
                      <img src="https://picsum.photos/seed/advisor/200" className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <p className="text-lg font-bold text-white">Advisor Maya Iyer</p>
                      <p className="text-xs text-slate-500 font-medium italic">"Deep Compatibility Deep-Dive"</p>
                   </div>
                </div>
                <div className="text-center md:text-right">
                   <p className="text-xl font-bold text-rose-500">Tomorrow @ 14:00</p>
                   <button className="mt-3 px-8 py-3 rounded-xl bg-white text-slate-950 font-black text-[9px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">
                      Confirm Presence
                   </button>
                </div>
             </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
           <div className="glass p-10 rounded-[3.5rem] border-amber-500/20 bg-amber-500/5 text-center">
              <i className="fa-solid fa-star text-amber-500 text-3xl mb-6 animate-pulse"></i>
              <h4 className="text-xl font-bold text-white mb-2">Priority Channel</h4>
              <p className="text-[9px] font-black text-amber-500 uppercase tracking-[0.3em] mb-6">Concierge Active</p>
              <button className="w-full py-4 rounded-2xl bg-white text-slate-950 font-black text-[10px] uppercase tracking-[0.3em] hover:bg-rose-600 hover:text-white transition-all mb-4">
                 Request Session
              </button>
              <button className="w-full py-4 rounded-2xl glass border border-white/10 text-white font-black text-[10px] uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                 Emergency Advisor
              </button>
           </div>

           <div className="glass p-10 rounded-[3.5rem] border-white/5 space-y-6">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/10 pb-4">Member ID: MS-VIP-{Math.floor(Math.random()*9000)+1000}</h4>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                    <span>Identity Status</span>
                    <span className="text-emerald-500">Verified Elite</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                    <span>Support Queue</span>
                    <span className="text-white">Priority 1</span>
                 </div>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-6 md:p-12">
      {view === 'dashboard' ? renderDashboard() : renderForm(view)}
    </div>
  );
};

export default VIPConsultationPage;
