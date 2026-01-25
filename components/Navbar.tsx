
import React, { useState } from 'react';
import { UserRole } from '../types';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-14 h-14" }) => (
  <div className={`${className} relative group cursor-pointer flex items-center justify-center shrink-0`}>
    <div className="absolute inset-0 bg-rose-500/20 blur-xl group-hover:bg-rose-500/40 transition-all rounded-full animate-pulse"></div>
    <div className="relative w-full h-full flex items-center justify-center animate-heartbeat">
      <svg viewBox="0 0 100 100" className="w-full h-full fill-rose-600 drop-shadow-[0_0_12px_rgba(225,29,72,0.5)] transition-all duration-500 group-hover:fill-rose-500 group-hover:scale-110">
        <path d="M 50 85 C 50 85 10 65 10 35 C 10 15 35 10 50 30 C 65 10 90 15 90 35 C 90 65 50 85 50 85" />
      </svg>
    </div>
  </div>
);

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isLoggedIn: boolean;
  onLogout: () => void;
  userRole?: UserRole | null;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, isLoggedIn, onLogout, userRole }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getWorkspacePage = () => {
    if (userRole === UserRole.ADMIN) return 'admin';
    if (userRole === UserRole.VIP_CONSULTANT) return 'vip-dashboard';
    if (userRole === UserRole.VENDOR) return 'vendor-dashboard';
    return 'dashboard';
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'vip-consultation', label: 'VIP Consultation' },
    { id: 'events', label: 'Wedding Events' },
    { id: 'about', label: 'About Us' },
    { id: 'success', label: 'Success Journey' },
    { id: 'contact', label: 'Contact' },
    ...(isLoggedIn ? [{ id: getWorkspacePage(), label: 'Workspace' }] : [])
  ];

  const handleMobileNav = (id: string) => {
    onNavigate(id);
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-[100] px-2 md:px-4 pt-4">
      <div className="max-w-7xl mx-auto glass rounded-2xl md:rounded-[2.5rem] px-4 md:px-8 h-16 md:h-20 flex justify-between items-center shadow-2xl transition-all duration-500 border-white/5 relative">
        <div className="flex items-center cursor-pointer group" onClick={() => handleMobileNav('home')}>
          <Logo className="w-10 h-10 md:w-12 md:h-12 mr-2 md:mr-4" />
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-bold text-white font-serif tracking-tighter group-hover:text-rose-400 transition-colors leading-none">Milan</span>
            <span className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-slate-500 opacity-60">Eternal Union</span>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map(item => (
            <button 
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all relative group py-2 ${
                (currentPage === item.id) ? 'text-rose-400' : 'text-slate-500 hover:text-white'
              }`}
            >
              {item.label}
              <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-rose-600 transition-transform duration-500 origin-left ${
                (currentPage === item.id) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2 md:space-x-6">
          {!isLoggedIn ? (
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleMobileNav('auth')}
                className="bg-rose-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-rose-500 active:scale-95 transition-all"
              >
                Sign In
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3 md:space-x-6">
              <button onClick={onLogout} className="text-slate-500 hover:text-rose-400 transition-all">
                <i className="fa-solid fa-power-off text-base md:text-lg"></i>
              </button>
              <div 
                className="h-8 w-8 md:h-10 md:w-10 rounded-xl md:rounded-2xl border border-white/10 overflow-hidden shadow-inner cursor-pointer hover:border-rose-500 transition-all p-0.5"
                onClick={() => onNavigate(getWorkspacePage())}
              >
                <img src="https://picsum.photos/seed/me/100" alt="Avatar" className="w-full h-full object-cover rounded-[10px] md:rounded-[14px]" />
              </div>
            </div>
          )}

          <button 
            className="lg:hidden w-10 h-10 glass flex items-center justify-center text-white rounded-xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 mx-0 glass rounded-2xl overflow-hidden lg:hidden border border-white/10 shadow-3xl animate-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col p-4 space-y-2">
              {navItems.map(item => (
                <button 
                  key={item.id}
                  onClick={() => handleMobileNav(item.id)}
                  className={`w-full text-left px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                    currentPage === item.id ? 'bg-rose-600/20 text-rose-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
