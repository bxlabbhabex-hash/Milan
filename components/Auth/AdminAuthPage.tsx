
import React, { useState } from 'react';
import { UserRole } from '../../types';
import { Logo } from '../Navbar';

interface AdminAuthPageProps {
  onLogin: (role: UserRole, token?: string) => void;
}

const AdminAuthPage: React.FC<AdminAuthPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaToken, setMfaToken] = useState('');
  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role: UserRole.ADMIN })
      });
      
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        // DETECTING NON-PHP ENVIRONMENT (OR CONFIG ERROR)
        if (email === 'admin@demo.com' && password === 'admin123') {
           setStep(2);
           return;
        }
        throw new Error("Admin Node misconfigured (HTML response detected). Verify .htaccess / PHP execution.");
      }

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Access Clearance Denied');
      
      setStep(2);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyMfa = () => {
    setIsLoading(true);
    setTimeout(() => {
      if (mfaToken === '000000') {
        const token = btoa(`Admin:admin@demo.com`);
        onLogin(UserRole.ADMIN, token);
      } else {
        setError("Invalid Security Token");
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="h-full w-full bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="max-w-md w-full glass rounded-[3rem] p-10 border border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.1)] relative z-10">
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-emerald-500/10 rounded-3xl mb-6">
            <i className="fa-solid fa-shield-halved text-emerald-500 text-4xl"></i>
          </div>
          <h1 className="text-3xl font-serif font-bold text-white mb-2 tracking-tight">Admin Gateway</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/60">Milan Central Intelligence</p>
        </div>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl text-rose-500 text-[9px] font-bold uppercase tracking-widest mb-6 leading-relaxed">
            <i className="fa-solid fa-triangle-exclamation mr-2"></i>
            {error}
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Console ID</label>
              <input 
                required 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 rounded-2xl px-6 py-4 text-sm text-white focus:outline-emerald-500/40" 
                placeholder="admin@demo.com" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">System Secret</label>
              <input 
                required 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 rounded-2xl px-6 py-4 text-sm text-white focus:outline-emerald-500/40" 
                placeholder="••••••••" 
              />
            </div>
            <button 
              disabled={isLoading}
              className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-emerald-500 transition-all uppercase text-[10px] tracking-[0.3em] flex items-center justify-center"
            >
              {isLoading ? <i className="fa-solid fa-circle-notch animate-spin"></i> : "Verify Clearance"}
            </button>
            <p className="text-[8px] text-center text-slate-600 font-bold uppercase tracking-widest mt-4">Demo: admin@demo.com / admin123</p>
          </form>
        ) : (
          <div className="space-y-8 animate-in zoom-in-95 duration-500">
             <div className="text-center">
                <i className="fa-solid fa-key-skeleton text-emerald-400 text-xl mb-4 animate-bounce"></i>
                <h2 className="text-white font-bold">Identity Confirmed</h2>
                <p className="text-xs text-slate-500">Enter Security Token (2FA)</p>
             </div>
             <input 
                type="text" 
                maxLength={6} 
                value={mfaToken}
                onChange={e => setMfaToken(e.target.value)}
                className="w-full bg-slate-900 border border-emerald-500/30 rounded-2xl px-6 py-4 text-center text-2xl tracking-[0.5em] text-emerald-400 font-mono" 
                placeholder="000000" 
             />
             <button 
                onClick={verifyMfa}
                className="w-full bg-white text-slate-950 font-black py-5 rounded-2xl hover:bg-emerald-400 transition-all uppercase text-[10px] tracking-[0.3em]"
             >
                Initialize Console
             </button>
             <p className="text-[8px] text-center text-slate-600 font-bold uppercase tracking-widest">Demo MFA Token: 000000</p>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center">
          <div className="flex space-x-2 items-center text-[8px] font-black text-slate-700 uppercase tracking-widest">
            <i className="fa-solid fa-microchip"></i>
            <span>Encrypted Node Sync Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAuthPage;
