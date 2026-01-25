
import React, { useState, useEffect, useMemo, useRef } from 'react';
import Navbar, { Logo } from './components/Navbar';
import ProfileCard from './components/ProfileCard';
import AdminPanel from './components/AdminPanel';
import AuthPage from './components/Auth/AuthPage';
import AdminAuthPage from './components/Auth/AdminAuthPage';
import CustomerDashboard from './components/Dashboard/CustomerDashboard';
import VIPDashboard from './components/Dashboard/VIPDashboard';
import ChatBox from './components/ChatBox';
import SearchFilters from './components/Filters/SearchFilters';
import AboutUs from './components/Static/AboutUs';
import SuccessJourney from './components/Static/SuccessJourney';
import ContactUs from './components/Static/ContactUs';
import RefundPolicy from './components/Static/RefundPolicy';
import PrivacyPolicy from './components/Static/PrivacyPolicy';
import TermsOfUse from './components/Static/TermsOfUse';
import CelestialInsight from './components/CelestialInsight';
import EventLanding from './components/EventManagement/EventLanding';
import EventAuth from './components/EventManagement/EventAuth';
import VendorDashboard from './components/EventManagement/VendorDashboard';
import VIPConsultationPage from './components/VIPConsultation/VIPConsultationPage';
import { MOCK_USERS } from './constants';
import { UserProfile, UserRole, DeepMatchInsight, VerificationStatus } from './types';
import { getDeepCelestialInsight } from './services/geminiService';

const FloatingHeartsDecor = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
      {[...Array(12)].map((_, i) => (
        <i 
          key={i} 
          className="fa-solid fa-heart absolute text-rose-500/20 animate-drifting" 
          style={{ 
            left: `${Math.random() * 100}%`, 
            top: `${Math.random() * 100}%`, 
            animationDelay: `${i * 2}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
            fontSize: `${Math.random() * 30 + 15}px` 
          }}
        ></i>
      ))}
    </div>
  );
};

const heightToInches = (hStr: string) => {
  const match = hStr.match(/(\d+)'(\d+)"/);
  if (!match) return 0;
  return parseInt(match[1]) * 12 + parseInt(match[2]);
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>(() => {
    if (window.location.hash === '#admin-gateway') return 'admin-gateway';
    return 'home';
  });
  
  const [userRole, setUserRole] = useState<UserRole | null>(() => {
    return localStorage.getItem('ms_role') as UserRole || null;
  });
  
  const [profiles, setProfiles] = useState<UserProfile[]>(MOCK_USERS);
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);
  const [deepMatchInsight, setDeepMatchInsight] = useState<DeepMatchInsight | null>(null);
  const [loadingDeepInsight, setLoadingDeepInsight] = useState(false);
  const insightSectionRef = useRef<HTMLDivElement>(null);

  const [filters, setFilters] = useState({
    gender: '',
    minAge: 18,
    maxAge: 60,
    religion: '',
    community: '',
    motherTongue: '',
    location: '',
    minHeight: '',
    maxHeight: ''
  });

  const currentUser = useMemo(() => {
    return profiles[0];
  }, [profiles]);

  const filteredProfiles = useMemo(() => {
    return profiles.filter(user => {
      const matchGender = !filters.gender || user.gender === filters.gender;
      const matchAge = user.age >= filters.minAge && user.age <= filters.maxAge;
      const matchReligion = !filters.religion || user.religion === filters.religion;
      const matchCommunity = !filters.community || user.community === filters.community;
      const matchTongue = !filters.motherTongue || user.motherTongue === filters.motherTongue;
      const matchLocation = !filters.location || user.location.toLowerCase().includes(filters.location.toLowerCase());
      
      const userHeightInches = heightToInches(user.physicalAttributes.height);
      const minHeightInches = filters.minHeight ? heightToInches(filters.minHeight) : 0;
      const maxHeightInches = filters.maxHeight ? heightToInches(filters.maxHeight) : 999;
      const matchHeight = userHeightInches >= minHeightInches && userHeightInches <= maxHeightInches;

      return matchGender && matchAge && matchReligion && matchCommunity && matchTongue && matchLocation && matchHeight;
    });
  }, [filters, profiles]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin-gateway') setCurrentPage('admin-gateway');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (role: UserRole, token?: string) => {
    if (token) localStorage.setItem('ms_token', token);
    localStorage.setItem('ms_role', role);
    setUserRole(role);
    if (role === UserRole.CUSTOMER) setCurrentPage('dashboard');
    else if (role === UserRole.VIP_CONSULTANT) setCurrentPage('vip-dashboard');
    else if (role === UserRole.VENDOR) setCurrentPage('vendor-dashboard');
    else if (role === UserRole.ADMIN) {
      setCurrentPage('admin');
      window.location.hash = '';
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    localStorage.removeItem('ms_token');
    localStorage.removeItem('ms_role');
    setCurrentPage('home');
    setSelectedProfile(null);
    setDeepMatchInsight(null);
    window.location.hash = '';
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setProfiles(prev => prev.map(p => p.id === updatedUser.id ? updatedUser : p));
  };

  const triggerDeepInsight = async (profile: UserProfile) => {
    setLoadingDeepInsight(true);
    setDeepMatchInsight(null);
    try {
      const insight = await getDeepCelestialInsight(currentUser, profile);
      if (insight) {
        setDeepMatchInsight(insight);
        // Scroll to insight section after state update
        setTimeout(() => {
          insightSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
      else throw new Error("Cloud synchronization failure");
    } catch (error) {
      console.error(error);
      alert("AI Intelligence nodes are temporarily misaligned. Retrying...");
    } finally {
      setLoadingDeepInsight(false);
    }
  };

  const renderHome = () => (
    <div className="space-y-12 md:space-y-20 py-6 md:py-12 px-4 md:px-6 animate-in fade-in duration-1000 relative z-10">
      <section className="relative min-h-[550px] md:h-[700px] flex items-center justify-center overflow-hidden glass rounded-3xl md:rounded-[4rem] shadow-2xl transition-all duration-700 group/hero border border-white/5 py-12">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover opacity-30 scale-105 group-hover/hero:scale-110 transition-transform duration-[3s]" 
            alt="Wedding Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 md:px-8 max-w-7xl w-full flex flex-col items-center">
          <div className="flex justify-center mb-4 md:mb-6">
            <div className="bg-rose-600/20 backdrop-blur-md px-4 md:px-6 py-1.5 md:py-2 rounded-full border border-rose-500/30 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] animate-bounce">
              <i className="fa-solid fa-sparkles mr-2 md:mr-3"></i> Premium Matrimony
            </div>
          </div>
          <h1 className="text-4xl md:text-9xl font-serif font-bold mb-4 md:mb-8 drop-shadow-2xl transition-all duration-1000">Milan</h1>
          <p className="text-sm md:text-2xl mb-8 md:mb-16 opacity-80 drop-shadow-md font-light italic max-w-2xl mx-auto leading-relaxed px-4">
            "Weaving timeless culture with futuristic intelligence to guide your heart's destiny."
          </p>
          <SearchFilters filters={filters} onFilterChange={setFilters} onSearch={() => document.getElementById('discovery')?.scrollIntoView({ behavior: 'smooth' })} />
        </div>
      </section>

      <section id="discovery" className="max-w-7xl mx-auto scroll-mt-24 px-2 md:px-4">
        <div className="flex justify-between items-center mb-12 px-4">
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-white">Suggested Spirits</h2>
          <div className="w-16 h-0.5 bg-rose-600"></div>
        </div>
        {filteredProfiles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-10">
            {filteredProfiles.map((user) => (
              <ProfileCard key={user.id} user={user} onClick={(u) => setSelectedProfile(u)} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 md:py-24 glass rounded-3xl md:rounded-[4rem] px-6 border border-white/5">
            <i className="fa-solid fa-heart-crack text-6xl md:text-8xl text-slate-800 mb-6 md:mb-8 animate-pulse"></i>
            <h3 className="text-xl md:text-3xl font-serif font-bold text-slate-400 mb-4">Dimensional alignment not yet achieved.</h3>
            <button 
              onClick={() => setFilters({ gender: '', minAge: 18, maxAge: 60, religion: '', community: '', motherTongue: '', location: '', minHeight: '', maxHeight: '' })}
              className="px-6 md:px-10 py-3 md:py-4 bg-white/5 border border-white/10 text-rose-400 font-black uppercase tracking-[0.3em] text-[10px] hover:bg-rose-600 hover:text-white transition-all rounded-2xl"
            >
              Reset Universal Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );

  const renderContent = () => {
    if (selectedProfile) {
      const isVerified = selectedProfile.verificationStatus === VerificationStatus.APPROVED || selectedProfile.verificationStatus === VerificationStatus.PHOTO_VERIFIED;
      return (
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 animate-in fade-in duration-700">
          <button 
            onClick={() => { setSelectedProfile(null); setDeepMatchInsight(null); }} 
            className="text-rose-500 mb-12 flex items-center uppercase font-black text-[10px] tracking-[0.3em] hover:text-white transition-colors group"
          >
            <i className="fa-solid fa-chevron-left mr-3 group-hover:-translate-x-2 transition-transform"></i> Back to Discovery
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 space-y-8">
              <div className="glass rounded-[4rem] p-3 border-white/10 shadow-3xl group overflow-hidden">
                <div className="relative h-[600px] rounded-[3.5rem] overflow-hidden">
                   <img src={selectedProfile.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]" alt={selectedProfile.fullName} />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                   <div className="absolute bottom-10 left-10 right-10">
                      <div className="flex items-center gap-4 mb-2">
                        <h2 className="text-5xl font-serif font-bold text-white leading-tight">{selectedProfile.fullName}</h2>
                        {isVerified && (
                          <div className="w-10 h-10 rounded-full bg-blue-500/20 backdrop-blur-md border border-blue-500/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.3)] animate-in zoom-in duration-500">
                            <i className="fa-solid fa-circle-check text-blue-400 text-xl"></i>
                          </div>
                        )}
                      </div>
                      <p className="text-rose-400 font-black uppercase tracking-[0.3em] text-xs">{selectedProfile.profession}</p>
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <button 
                  onClick={() => triggerDeepInsight(selectedProfile)}
                  disabled={loadingDeepInsight}
                  className={`p-6 rounded-[2.5rem] flex flex-col items-center justify-center gap-3 shadow-xl active:scale-95 transition-all group overflow-hidden relative ${deepMatchInsight ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-400' : 'bg-rose-600 text-white hover:bg-rose-500'}`}
                >
                  {loadingDeepInsight ? (
                    <i className="fa-solid fa-circle-notch animate-spin text-2xl"></i>
                  ) : deepMatchInsight ? (
                    <i className="fa-solid fa-check-double text-2xl"></i>
                  ) : (
                    <i className="fa-solid fa-sparkles text-2xl group-hover:rotate-12 transition-transform"></i>
                  )}
                  <span className="text-[10px] font-black uppercase tracking-widest">{loadingDeepInsight ? 'Calculating...' : deepMatchInsight ? 'Insights Ready' : 'Deep Insight'}</span>
                  {!deepMatchInsight && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>}
                </button>
                <button className="glass p-6 rounded-[2.5rem] flex flex-col items-center justify-center gap-3 shadow-xl hover:bg-white/10 active:scale-95 transition-all">
                  <i className="fa-solid fa-heart text-2xl text-rose-500"></i>
                  <span className="text-[10px] font-black uppercase tracking-widest">Connect Soul</span>
                </button>
              </div>

              {deepMatchInsight ? (
                <div className="glass p-10 rounded-[3rem] border-emerald-500/20 bg-emerald-500/5 animate-in slide-in-from-left-4 duration-500">
                  <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.4em] mb-4">Alignment Resonance</h4>
                  <div className="flex items-end gap-3 mb-4">
                    <span className="text-5xl font-black text-white">94%</span>
                    <span className="text-xs text-slate-500 font-bold uppercase pb-1 tracking-widest">Match Strength</span>
                  </div>
                  <p className="text-slate-400 text-sm italic font-serif leading-relaxed">
                    "Exceptional dimensional alignment detected in communication and core family values."
                  </p>
                </div>
              ) : (
                <div className="glass p-10 rounded-[3rem] border-rose-500/20 bg-rose-500/5">
                  <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.4em] mb-4">Quick Analysis</h4>
                  <div className="space-y-4">
                    <p className="text-slate-400 text-sm italic font-serif leading-relaxed">
                      "Initial nodes suggest a high-potential synergy. Unlock Deep Insights for psychographic breakdown."
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-12">
               {/* Core Information Section */}
               <div className="glass p-10 md:p-16 rounded-[4rem] border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 blur-[100px] rounded-full pointer-events-none"></div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-8 border-b border-white/5 pb-6">Personal Essence</h3>
                  <p className="text-slate-400 text-lg leading-relaxed italic font-serif mb-12">
                    "{selectedProfile.bio}"
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.4em] mb-4">Core Attributes</h4>
                       <div className="space-y-4">
                         {[
                           { l: 'Age', v: selectedProfile.age },
                           { l: 'Region', v: selectedProfile.location },
                           { l: 'Religion', v: selectedProfile.religion },
                           { l: 'Community', v: selectedProfile.community || 'N/A' },
                           { l: 'Mother Tongue', v: selectedProfile.motherTongue }
                         ].map(item => (
                           <div key={item.l} className="flex justify-between items-center py-3 border-b border-white/5 hover:border-white/20 transition-all">
                             <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{item.l}</span>
                             <span className="text-sm font-bold text-white">{item.v}</span>
                           </div>
                         ))}
                       </div>
                    </div>
                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.4em] mb-4">Social Echo</h4>
                       <div className="space-y-4">
                         {[
                           { l: 'Degree', v: selectedProfile.education },
                           { l: 'Income', v: selectedProfile.income },
                           { l: 'Lifestyle', v: selectedProfile.lifestyle.diet },
                           { l: 'Values', v: selectedProfile.familyDetails.familyValues }
                         ].map(item => (
                           <div key={item.l} className="flex justify-between items-center py-3 border-b border-white/5 hover:border-white/20 transition-all">
                             <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{item.l}</span>
                             <span className="text-sm font-bold text-white">{item.v}</span>
                           </div>
                         ))}
                       </div>
                    </div>
                  </div>
               </div>

               {/* AI Match Insights Section (Conditional) */}
               {deepMatchInsight && (
                 <div ref={insightSectionRef} className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
                   <CelestialInsight insight={deepMatchInsight} inline={true} />
                 </div>
               )}

               <div className="glass p-10 md:p-16 rounded-[4rem] border-white/5">
                  <h3 className="text-2xl font-serif font-bold text-white mb-8">Celestial Trajectory</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                     <div className="space-y-4 p-8 bg-white/5 rounded-[2.5rem] border border-white/5 group hover:bg-white/10 transition-all">
                        <i className="fa-solid fa-comments text-rose-500 text-xl group-hover:scale-110 transition-transform"></i>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Communication Style</p>
                        <p className="text-sm text-slate-300 leading-relaxed italic">{selectedProfile.lifestyle.communicationStyle}</p>
                     </div>
                     <div className="space-y-4 p-8 bg-white/5 rounded-[2.5rem] border border-white/5 group hover:bg-white/10 transition-all">
                        <i className="fa-solid fa-mountain text-amber-500 text-xl group-hover:scale-110 transition-transform"></i>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Growth Horizons</p>
                        <p className="text-sm text-slate-300 leading-relaxed italic">{selectedProfile.lifestyle.lifeGoals}</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      );
    }
    
    switch (currentPage) {
      case 'auth': return <AuthPage onLogin={handleLogin} />;
      case 'admin-gateway': return <AdminAuthPage onLogin={handleLogin} />;
      case 'admin': return <AdminPanel />;
      case 'dashboard': return <CustomerDashboard user={currentUser} onUpdateUser={handleUpdateUser} />;
      case 'vip-dashboard': return <VIPDashboard />;
      case 'vendor-dashboard': return <VendorDashboard />;
      case 'vip-consultation': return <VIPConsultationPage />;
      case 'events': return <EventLanding onNavigate={setCurrentPage} />;
      case 'event-auth': return <EventAuth onLogin={handleLogin} />;
      case 'about': return <AboutUs />;
      case 'success': return <SuccessJourney />;
      case 'contact': return <ContactUs />;
      case 'refund': return <RefundPolicy />;
      case 'privacy': return <PrivacyPolicy />;
      case 'terms': return <TermsOfUse />;
      default: return renderHome();
    }
  };

  const isFullScreenView = currentPage === 'admin' || currentPage === 'admin-gateway';

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-500 selection:bg-rose-600/30 relative">
      <FloatingHeartsDecor />
      
      {!isFullScreenView && (
        <Navbar 
          onNavigate={(page) => { setCurrentPage(page); setSelectedProfile(null); setDeepMatchInsight(null); }} 
          currentPage={currentPage} 
          isLoggedIn={userRole !== null}
          onLogout={handleLogout}
          userRole={userRole}
        />
      )}
      
      <main className={`flex-grow relative z-10 w-full overflow-x-hidden ${isFullScreenView ? '' : 'pb-12'}`}>
        {renderContent()}
      </main>

      {!isFullScreenView && <ChatBox />}

      {!isFullScreenView && (
        <footer className="mt-16 md:mt-24 pb-8 md:pb-12 px-4 md:px-6 relative z-10">
          <div className="max-w-7xl mx-auto glass rounded-3xl md:rounded-[4rem] p-8 md:p-16 border border-white/5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
              <div className="md:col-span-2">
                <div className="flex items-center mb-6 md:mb-10 group/logo cursor-pointer" onClick={() => setCurrentPage('home')}>
                  <Logo className="w-12 h-12 md:w-16 md:h-16 mr-4 md:mr-6" />
                  <div className="flex flex-col">
                    <span className="text-2xl md:text-3xl font-bold font-serif text-white">Milan</span>
                    <span className="text-[7px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-slate-500">Universal Union</span>
                  </div>
                </div>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-sm opacity-60 italic font-serif mb-8 md:mb-12">
                  "Weaving ancient traditions with futuristic intelligence to facilitate divine unions across the digital landscape."
                </p>
                <div className="flex flex-wrap gap-3 md:gap-4">
                  {[
                    { icon: 'fa-facebook-f', color: 'hover:bg-[#1877F2]', url: '#' },
                    { icon: 'fa-instagram', color: 'hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]', url: '#' },
                    { icon: 'fa-x-twitter', color: 'hover:bg-slate-950', url: '#' },
                    { icon: 'fa-linkedin-in', color: 'hover:bg-[#0A66C2]', url: '#' }
                  ].map((social, i) => (
                    <a key={i} href={social.url} className={`w-10 h-10 md:w-12 md:h-12 glass rounded-xl md:rounded-2xl flex items-center justify-center text-slate-400 transition-all ${social.color} hover:text-white shadow-xl`}>
                      <i className={`fa-brands ${social.icon} text-base md:text-lg`}></i>
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:contents">
                <div className="space-y-6 md:space-y-10">
                  <h4 className="text-[8px] md:text-[10px] font-black text-white uppercase tracking-[0.3em] md:tracking-[0.4em]">Platform</h4>
                  <ul className="space-y-4 md:space-y-6 text-[9px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    <li><button onClick={() => setCurrentPage('about')} className="hover:text-rose-400 transition-all">About Us</button></li>
                    <li><button onClick={() => setCurrentPage('success')} className="hover:text-rose-400 transition-all">Success Journey</button></li>
                    <li><button onClick={() => setCurrentPage('contact')} className="hover:text-rose-400 transition-all">Support Nexus</button></li>
                  </ul>
                </div>
                <div className="space-y-6 md:space-y-10">
                  <h4 className="text-[8px] md:text-[10px] font-black text-white uppercase tracking-[0.3em] md:tracking-[0.4em]">Governance</h4>
                  <ul className="space-y-4 md:space-y-6 text-[9px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    <li><button onClick={() => setCurrentPage('privacy')} className="hover:text-rose-400 transition-all">Privacy</button></li>
                    <li><button onClick={() => setCurrentPage('terms')} className="hover:text-rose-400 transition-all">Terms</button></li>
                    <li><button onClick={() => setCurrentPage('refund')} className="hover:text-rose-400 transition-all">Integrity Charter</button></li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-12 md:mt-24 pt-6 md:pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-slate-500 text-center md:text-left">&copy; 2024 Milan Matrimony. Secure Data Custody.</p>
              <div className="flex items-center space-x-3 glass bg-white/5 px-4 md:px-6 py-2 md:py-2.5 rounded-full border border-white/10 hover:border-rose-500/30 transition-all">
                <i className="fa-solid fa-shield-halved text-emerald-500 text-xs"></i>
                <span className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-slate-400">Secured by <span className="text-white normal-case">bxSecurity Clusters</span></span>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
