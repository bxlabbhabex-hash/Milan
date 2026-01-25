
import React, { useState } from 'react';
import { MOCK_USERS } from '../../constants';
import ProfileCard from '../ProfileCard';
import SecuritySettings from '../Settings/SecuritySettings';
import PhotoManager from '../PhotoManager';
import { UserProfile } from '../../types';

interface CustomerDashboardProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ user, onUpdateUser }) => {
  const [showSecurity, setShowSecurity] = useState(false);
  const [showPhotoManager, setShowPhotoManager] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12 space-y-8 md:space-y-16 animate-in fade-in duration-1000">
      {showSecurity && <SecuritySettings onClose={() => setShowSecurity(false)} />}
      {showPhotoManager && (
        <PhotoManager 
          user={user} 
          onUpdate={onUpdateUser} 
          onClose={() => setShowPhotoManager(false)} 
        />
      )}
      
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-6">
          <div className="relative group cursor-pointer" onClick={() => setShowPhotoManager(true)}>
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-rose-500/20 overflow-hidden shadow-2xl transition-transform group-hover:scale-105">
              <img src={user.imageUrl} className="w-full h-full object-cover" alt={user.fullName} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <i className="fa-solid fa-camera text-white text-xl"></i>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">Namaste, {user.fullName.split(' ')[0]}!</h2>
            <div className="flex items-center space-x-2 md:space-x-3 mt-2 md:mt-4">
               <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500 animate-pulse"></div>
               <p className="text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] md:tracking-[0.3em]">Your destiny is active</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 md:space-x-4 w-full md:w-auto">
          <button 
            onClick={() => setShowPhotoManager(true)}
            className="glass px-6 py-3 rounded-2xl flex items-center gap-3 text-slate-400 hover:text-rose-500 transition-all shadow-xl group"
          >
            <i className="fa-solid fa-images group-hover:scale-110 transition-transform"></i>
            <span className="text-[9px] font-black uppercase tracking-widest">My Photos</span>
          </button>
          <button 
            onClick={() => setShowSecurity(true)}
            className="glass w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center text-slate-400 hover:text-rose-600 transition-all shadow-xl"
          >
            <i className="fa-solid fa-shield-halved"></i>
          </button>
          <div className="flex-grow glass px-4 md:px-8 py-3 md:py-4 rounded-2xl md:rounded-[2rem] flex items-center space-x-3 md:space-x-6 border-white/10 shadow-xl">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-rose-600 rounded-xl md:rounded-2xl flex items-center justify-center text-white shrink-0">
              <i className="fa-solid fa-crown text-base md:text-xl"></i>
            </div>
            <div>
              <p className="text-[7px] md:text-[9px] font-black text-slate-500 uppercase tracking-widest">Membership</p>
              <p className="text-sm md:text-base font-bold text-white">{user.membershipLevel}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-10">
        <div className="lg:col-span-3 space-y-8 md:space-y-12">
          <section>
             <h3 className="text-xl md:text-2xl font-serif font-bold mb-6 md:mb-8 px-2 flex items-center text-white">
                <i className="fa-solid fa-bolt text-amber-400 mr-3 md:mr-4"></i> High Potential Matches
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                {MOCK_USERS.filter(u => u.id !== user.id).slice(0, 2).map(match => (
                  <ProfileCard key={match.id} user={match} onClick={() => {}} />
                ))}
             </div>
          </section>

          <section className="glass p-8 md:p-12 rounded-3xl md:rounded-[3.5rem] text-white relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 md:p-12 opacity-5 scale-125 md:scale-150 transition-transform duration-1000 group-hover:rotate-12">
                <i className="fa-solid fa-gem text-7xl md:text-9xl"></i>
             </div>
             <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4 md:mb-6">Celestial Matchmaking</h3>
             <p className="text-xs md:text-sm text-slate-400 mb-6 md:mb-10 max-w-lg leading-relaxed">Unlock dimensional compatibility analysis and priority placement with our VIP upgrade.</p>
             <button className="bg-white text-slate-900 px-8 md:px-10 py-3 md:py-4 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] hover:scale-105 transition-all">Initialize VIP</button>
          </section>
        </div>

        <aside className="space-y-6 md:space-y-8">
           <div className="glass rounded-3xl md:rounded-[3rem] p-6 md:p-8 space-y-6 md:space-y-8">
              <h4 className="text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] border-b border-white/10 pb-4">Realtime Metrics</h4>
              {[
                { l: 'Profile Views', v: '124', i: 'fa-eye', c: 'text-sky-400' },
                { l: 'Heart Sent', v: '42', i: 'fa-heart', c: 'text-rose-400' },
                { l: 'New Replies', v: '8', i: 'fa-envelope', c: 'text-indigo-400' }
              ].map(item => (
                <div key={item.l} className="flex justify-between items-center group">
                  <div className="flex items-center space-x-3 md:space-x-4">
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl bg-white/10 flex items-center justify-center"><i className={`fa-solid ${item.i} text-[10px] ${item.c}`}></i></div>
                    <span className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.l}</span>
                  </div>
                  <span className="text-base md:text-lg font-bold text-white group-hover:scale-110 transition-transform">{item.v}</span>
                </div>
              ))}
           </div>
        </aside>
      </div>
    </div>
  );
};

export default CustomerDashboard;
