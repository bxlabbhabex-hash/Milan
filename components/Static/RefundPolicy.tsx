
import React from 'react';

const PolicySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-700">
    <h3 className="text-xl md:text-2xl font-serif font-bold text-white flex items-center">
      <div className="w-2 h-2 rounded-full bg-amber-500 mr-4 shadow-[0_0_12px_rgba(245,158,11,0.6)]"></div>
      {title}
    </h3>
    <div className="text-slate-400 text-sm md:text-base leading-relaxed pl-6 border-l border-white/10 ml-1">
      {children}
    </div>
  </div>
);

const ProcessStep: React.FC<{ num: string; title: string; desc: string }> = ({ num, title, desc }) => (
  <div className="flex flex-col items-center text-center space-y-4 group">
    <div className="w-16 h-16 rounded-2xl glass border border-amber-500/30 flex items-center justify-center text-xl font-black text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-500 shadow-xl">
      {num}
    </div>
    <h4 className="text-white font-bold uppercase text-[10px] tracking-widest">{title}</h4>
    <p className="text-slate-500 text-[9px] uppercase tracking-wider leading-relaxed">{desc}</p>
  </div>
);

const RefundPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Header with Enhanced Guarantee Seal */}
      <div className="text-center mb-16 md:mb-24 relative">
        <div className="inline-block relative mb-12">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full glass border-2 border-amber-500/40 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(245,158,11,0.15)] relative group cursor-pointer hover:scale-105 transition-transform">
            <div className="absolute inset-0 bg-amber-500/10 rounded-full animate-ping opacity-20"></div>
            <div className="absolute inset-0 bg-amber-500/5 rounded-full animate-pulse"></div>
            <i className="fa-solid fa-shield-check text-amber-500 text-3xl md:text-4xl mb-1"></i>
            <span className="text-[10px] md:text-[12px] font-black text-white uppercase tracking-tighter">30 DAY</span>
            <span className="text-[8px] md:text-[10px] font-bold text-amber-500 uppercase tracking-[0.2em] text-center leading-tight">Golden<br/>Guarantee</span>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Integrity & Confidence</h1>
        <p className="text-slate-400 font-serif italic text-lg md:text-xl max-w-2xl mx-auto opacity-80">
          "Your happiness is our mission. If we don't meet your expectations, we don't keep your investment."
        </p>
      </div>

      <div className="space-y-12 md:space-y-20">
        <div className="glass p-8 md:p-16 rounded-[4rem] border border-white/5 space-y-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none"></div>

          <PolicySection title="The 30-Day Golden Pledge">
            <p>
              Milan is built on trust. If you find that our premium services or AI-matchmaking algorithms are not aligning with your expectations within the first <span className="text-amber-500 font-bold">30 calendar days</span> of your first subscription, we provide a full, hassle-free refund. 
            </p>
            <p className="mt-4">
              We believe in the quality of our community and the precision of our technology, which is why we take the financial risk so you don't have to.
            </p>
          </PolicySection>

          {/* Visual Process Timeline */}
          <div className="pt-12 border-t border-white/5">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-10 text-center">Seamless Restoration Process</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"></div>
              <ProcessStep 
                num="01" 
                title="Secure Request" 
                desc="Signal our financial concierge via the support nexus." 
              />
              <ProcessStep 
                num="02" 
                title="Rapid Verification" 
                desc="Our team verifies the 30-day window and profile status." 
              />
              <ProcessStep 
                num="03" 
                title="Full Restoration" 
                desc="Credits are restored to your original source within 5 cycles." 
              />
            </div>
          </div>

          <PolicySection title="Eligibility Parameters">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                <i className="fa-solid fa-circle-check text-emerald-500 mb-3"></i>
                <h5 className="text-white font-bold text-sm mb-2">Qualifying Requests</h5>
                <ul className="text-[11px] text-slate-400 space-y-2 list-inside list-disc">
                  <li>First-time premium subscribers</li>
                  <li>Requests within 30 days of purchase</li>
                  <li>Profiles with verified identity</li>
                </ul>
              </div>
              <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                <i className="fa-solid fa-circle-xmark text-rose-500 mb-3"></i>
                <h5 className="text-white font-bold text-sm mb-2">Exclusions</h5>
                <ul className="text-[11px] text-slate-400 space-y-2 list-inside list-disc">
                  <li>Renewals or secondary upgrades</li>
                  <li>Profiles suspended for abuse</li>
                  <li>Specialized VIP concierge labor</li>
                </ul>
              </div>
            </div>
          </PolicySection>

          <PolicySection title="The Support Nexus">
            <p>
              To initiate your request, simply navigate to the <span className="text-amber-500">Contact Support</span> page or transmit an encrypted message directly to <span className="text-white font-bold underline decoration-amber-500/40 underline-offset-4">billing@milan.com</span>. Please quote your Soul ID for priority processing.
            </p>
          </PolicySection>

          <div className="pt-12 border-t border-white/10 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 mb-6 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
              <i className="fa-solid fa-file-shield text-xl"></i>
            </div>
            <p className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] mb-2">Guaranteed Integrity Charter</p>
            <p className="text-[8px] font-bold text-slate-700 uppercase tracking-widest">Version 2.4 | Active Governance 2024</p>
          </div>
        </div>

        {/* Confidence CTA */}
        <div className="text-center">
           <p className="text-slate-500 text-sm italic font-serif mb-8">"Trust is the foundation of every union. We start by building ours with you."</p>
           <div className="flex justify-center gap-4">
              <div className="glass px-6 py-3 rounded-full flex items-center gap-3 border-emerald-500/20">
                <i className="fa-solid fa-check-double text-emerald-500"></i>
                <span className="text-[10px] font-black text-white uppercase tracking-widest">SSL Secured</span>
              </div>
              <div className="glass px-6 py-3 rounded-full flex items-center gap-3 border-emerald-500/20">
                <i className="fa-solid fa-user-shield text-emerald-500"></i>
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Privacy Verified</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
