
import React from 'react';

const PolicySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-700">
    <h3 className="text-xl md:text-2xl font-serif font-bold text-white flex items-center">
      <div className="w-2 h-2 rounded-full bg-emerald-500 mr-4 shadow-[0_0_12px_rgba(16,185,129,0.6)]"></div>
      {title}
    </h3>
    <div className="text-slate-400 text-sm md:text-base leading-relaxed pl-6 border-l border-white/10 ml-1">
      {children}
    </div>
  </div>
);

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="text-center mb-16 md:mb-24">
        <div className="inline-block p-4 bg-emerald-500/10 rounded-3xl mb-6">
          <i className="fa-solid fa-user-shield text-emerald-500 text-4xl"></i>
        </div>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Privacy Charter</h1>
        <p className="text-slate-400 font-serif italic text-lg md:text-xl max-w-2xl mx-auto opacity-80">
          "Your identity is sacred. We protect your data as if it were our own."
        </p>
      </div>

      <div className="glass p-8 md:p-16 rounded-[4rem] border border-white/5 space-y-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none"></div>

        <PolicySection title="1. Data Collection & Intent">
          <p>
            Milan collects information essential to weaving your perfect union. This includes identification data (name, DOB), cultural markers (religion, tongue), and lifestyle preferences. We only collect what is necessary to power our dimensional matchmaking.
          </p>
        </PolicySection>

        <PolicySection title="2. AI Matchmaking Intelligence">
          <p>
            Our matchmaking is powered by advanced Gemini-based AI. Your profile data is processed to determine compatibility scores. This processing is automated and strictly controlled; your data is never used to train public AI models.
          </p>
        </PolicySection>

        <PolicySection title="3. Profile Visibility Control">
          <p>
            You maintain absolute sovereignty over your visibility. You can choose to hide your profile from search engines, blur your photos for non-premium members, or restrict contact to verified users only.
          </p>
        </PolicySection>

        <PolicySection title="4. Security Measures">
          <p>
            We employ AES-256 encryption for all data at rest and TLS 1.3 for data in transit. Our "bxSecurity" node monitors for suspicious activity 24/7, ensuring a safe harbor for your personal journey.
          </p>
        </PolicySection>

        <div className="pt-12 border-t border-white/10 flex flex-col items-center text-center">
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.5em] mb-2">Milan Privacy Governance</p>
          <p className="text-[8px] font-bold text-slate-700 uppercase tracking-widest">Effective June 2024 | Version 3.1</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
