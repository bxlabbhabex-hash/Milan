
import React from 'react';

const SectionHeader: React.FC<{ title: string; icon: string }> = ({ title, icon }) => (
  <div className="flex items-center space-x-4 mb-8 group">
    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600/20 to-rose-400/10 flex items-center justify-center text-rose-500 border border-rose-500/20 shadow-lg shadow-rose-600/5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
      <i className={`fa-solid ${icon} text-lg animate-pulse-fast`}></i>
    </div>
    <div>
      <h3 className="text-xl font-serif font-bold text-white tracking-wide group-hover:text-rose-400 transition-colors">{title}</h3>
      <div className="h-0.5 w-0 group-hover:w-full bg-rose-600 transition-all duration-700"></div>
    </div>
  </div>
);

const LinkChip: React.FC<{ label: string }> = ({ label }) => (
  <button className="relative overflow-hidden px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[9px] font-black text-slate-400 uppercase tracking-widest hover:border-rose-500/60 hover:text-white hover:bg-rose-600/20 hover:shadow-[0_0_20px_rgba(225,29,72,0.2)] transition-all duration-500 group/chip">
    <span className="relative z-10">{label}</span>
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/chip:translate-x-full transition-transform duration-1000"></div>
  </button>
);

const AboutUs: React.FC = () => {
  const exploreBy = ["Community", "Country", "Marital Status", "Religion", "City", "State", "Mother Tongue"];
  const communities = ["Rajput", "Maratha", "Yadav", "Agarwal", "Brahmin", "Reddy", "Kapu", "Kama", "Vanniyar", "Nadar", "More Communities"];
  const datingCategories = ["Country", "City Wise", "Country Singles", "City Singles"];
  const datingCountries = ["Australia", "Canada", "UK", "USA", "India"];
  const kundali = ["Tamil", "Telugu", "Malayalam", "Marathi", "Gujarati", "Kannada"];
  const services = ["Marathi", "Assamese", "Bengali", "Buddhist", "Christian", "Hindi", "Gujarati", "Jain", "Kannada", "Kashmiri", "Konkani", "Malayalee", "Marwari", "Muslim", "NRI", "Punjabi", "Tamil", "Telugu"];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-600/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/5 blur-[150px] rounded-full pointer-events-none -z-10"></div>

      {/* Page Header */}
      <div className="text-center mb-32 relative">
        <div className="inline-block relative">
           <i className="fa-solid fa-sparkles absolute -top-8 -left-8 text-rose-500/40 text-2xl animate-pulse"></i>
           <i className="fa-solid fa-sparkles absolute -bottom-8 -right-8 text-rose-400/40 text-xl animate-pulse" style={{ animationDelay: '1s' }}></i>
           <h1 className="text-7xl font-serif font-bold text-white mb-6 tracking-tight">Our Universe</h1>
        </div>
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-rose-600 to-transparent mx-auto mb-10 shadow-[0_0_10px_rgba(225,29,72,0.8)]"></div>
        <p className="text-slate-400 max-w-2xl mx-auto italic font-serif text-xl leading-relaxed opacity-80">
          "Milan is more than a platform; it is a celestial map guiding destined hearts across communities, cultures, and continents."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {/* Explore By */}
        <div className="glass p-10 rounded-[3.5rem] border border-white/10 hover:border-rose-500/40 hover:bg-white/[0.03] transition-all group relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-rose-600/10 blur-2xl rounded-full"></div>
          <SectionHeader title="Explore Profiles By" icon="fa-compass" />
          <div className="flex flex-wrap gap-3 relative z-10">
            {exploreBy.map(item => <LinkChip key={item} label={item} />)}
          </div>
        </div>

        {/* Communities */}
        <div className="glass p-10 rounded-[3.5rem] border border-white/10 hover:border-rose-500/40 hover:bg-white/[0.03] transition-all relative overflow-hidden">
          <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-indigo-600/10 blur-2xl rounded-full"></div>
          <SectionHeader title="Top Communities" icon="fa-people-group" />
          <div className="flex flex-wrap gap-3">
            {communities.map(item => <LinkChip key={item} label={`${item} Matrimony`} />)}
          </div>
        </div>

        {/* Dating */}
        <div className="glass p-10 rounded-[3.5rem] border border-white/10 hover:border-rose-500/40 hover:bg-white/[0.03] transition-all relative overflow-hidden">
          <SectionHeader title="Global Discovery" icon="fa-earth-americas" />
          <div className="space-y-8">
            <div className="flex flex-wrap gap-3">
               {datingCategories.map(item => <LinkChip key={item} label={item} />)}
            </div>
            <div className="pt-8 border-t border-white/5">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rose-500/60 mb-5">Global Hotspots</p>
              <div className="flex flex-wrap gap-3">
                {datingCountries.map(item => <LinkChip key={item} label={`Dating in ${item}`} />)}
              </div>
            </div>
          </div>
        </div>

        {/* Horoscope */}
        <div className="glass p-10 rounded-[3.5rem] border border-white/10 hover:border-rose-500/40 hover:bg-white/[0.03] transition-all relative overflow-hidden">
           <i className="fa-solid fa-star absolute top-10 right-10 text-rose-500/10 text-4xl animate-pulse"></i>
          <SectionHeader title="Celestial Alignment" icon="fa-moon" />
          <div className="space-y-6">
            <p className="text-sm text-slate-500 italic leading-relaxed mb-6 font-serif">Precision Kundali matching across deep linguistic traditions and astronomical data.</p>
            <div className="flex flex-wrap gap-3">
              {kundali.map(item => <LinkChip key={item} label={`${item} Kundali Matching`} />)}
            </div>
          </div>
        </div>

        {/* Community Matrimony Services */}
        <div className="glass p-10 rounded-[3.5rem] border border-white/10 hover:border-rose-500/40 hover:bg-white/[0.03] transition-all md:col-span-2 relative overflow-hidden group/services">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-600/5 blur-[100px] rounded-full pointer-events-none"></div>
          <SectionHeader title="Dedicated Milan Services" icon="fa-heart-circle-check" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {services.map(item => (
              <button key={item} className="flex flex-col items-start p-5 rounded-3xl bg-white/5 border border-white/10 hover:bg-rose-600/20 hover:border-rose-600/60 hover:shadow-xl hover:shadow-rose-600/10 transition-all group/service relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-rose-500/10 to-transparent opacity-0 group-hover/service:opacity-100 transition-opacity"></div>
                <span className="text-white font-bold text-sm mb-1.5 group-hover/service:text-rose-400 group-hover/service:translate-x-1 transition-all">{item}</span>
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest group-hover/service:text-slate-300 transition-colors">Milan Service</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="mt-32 text-center">
        <div className="inline-flex items-center space-x-6 glass px-10 py-5 rounded-full border border-white/10">
          <i className="fa-solid fa-infinity text-rose-600 text-2xl animate-pulse"></i>
          <span className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-500">Your destiny, curated by Milan</span>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
