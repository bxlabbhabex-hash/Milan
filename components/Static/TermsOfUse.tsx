
import React from 'react';

const TermItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="glass p-8 rounded-3xl border border-white/5 hover:bg-white/[0.02] transition-colors">
    <h4 className="text-rose-400 font-black uppercase text-[10px] tracking-[0.3em] mb-4">{title}</h4>
    <div className="text-slate-400 text-sm leading-relaxed space-y-4">
      {children}
    </div>
  </div>
);

const TermsOfUse: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-20 animate-in fade-in slide-in-from-right-8 duration-1000">
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="lg:w-1/3">
          <div className="sticky top-32 space-y-8">
            <h1 className="text-5xl font-serif font-bold text-white">Integrity Charter</h1>
            <p className="text-slate-500 text-sm italic leading-relaxed">
              By entering Milan, you agree to our spiritual and legal code of conduct designed to protect every soul on our platform.
            </p>
            <div className="p-6 rounded-2xl bg-rose-600/5 border border-rose-600/20">
              <h5 className="text-white font-bold text-xs mb-3 flex items-center">
                <i className="fa-solid fa-bolt text-rose-500 mr-2"></i> Quick Highlights
              </h5>
              <ul className="text-[10px] text-slate-400 space-y-2 uppercase tracking-widest font-bold">
                <li>• 21+ Age Requirement</li>
                <li>• Verified Identity Only</li>
                <li>• No Commercial Usage</li>
                <li>• Zero Tolerance Abuse</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:w-2/3 space-y-8">
          <TermItem title="Eligibility">
            <p>
              To access Milan, you must be of legal marriageable age as per the laws of your jurisdiction (minimum 21 years for males and 18 years for females in India).
            </p>
          </TermItem>

          <TermItem title="Account Integrity">
            <p>
              You are permitted only one profile. Impersonation of another person or providing false biographical data is grounds for immediate, permanent suspension of all services without refund.
            </p>
          </TermItem>

          <TermItem title="Service Limitations">
            <p>
              While our AI models strive for perfect alignment, Milan does not guarantee a successful marriage. We provide a platform for discovery, but the final union remains a human endeavor.
            </p>
          </TermItem>

          <TermItem title="Community Code">
            <p>
              Harassment, offensive language, or the solicitation of funds from other members is strictly prohibited. All interactions are monitored by our moderation AI to maintain a sacred environment.
            </p>
          </TermItem>

          <TermItem title="Termination">
            <p>
              Milan reserves the right to terminate your access at any time if our Integrity Charter is breached. Data associated with terminated accounts may be retained for security auditing purposes.
            </p>
          </TermItem>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
