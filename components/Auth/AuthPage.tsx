
import React, { useState } from 'react';
import { UserRole } from '../../types';
import { Logo } from '../Navbar';

interface AuthPageProps {
  onLogin: (role: UserRole, token?: string) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const demoAccounts = {
    [UserRole.CUSTOMER]: { e: 'customer@demo.com', pw: 'customer123' },
    [UserRole.VIP_CONSULTANT]: { e: 'vip@demo.com', pw: 'vip123' }
  };

  const fillDemo = () => {
    const account = demoAccounts[role as keyof typeof demoAccounts] || { e: 'admin@demo.com', pw: 'admin123' };
    setEmail(account.e);
    setPassword(account.pw);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, email, password })
      });

      // Handle the case where the server returns HTML instead of JSON (common config error)
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        // DETECTING NON-PHP ENVIRONMENT (OR CONFIG ERROR)
        if (email === demoAccounts[role as keyof typeof demoAccounts]?.e && password === demoAccounts[role as keyof typeof demoAccounts]?.pw) {
           // Fallback to demo mode for preview if credentials match
           console.warn("Backend not detected, activating Demo Fallback");
           onLogin(role, btoa(`${role}:${email}`));
           return;
        }
        throw new Error("Cloud Gateway misconfigured (HTML response detected). Please check .htaccess and PHP handler.");
      }

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Identity Verification Failed');

      onLogin(data.role as UserRole, data.token);
    } catch (err: any) {
      setError(err.message || 'System handshaking timeout. Please verify network status.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-1000">
      <div className="max-w-6xl w-full glass rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/5">
        <div className="w-full md:w-5/12 p-10 md:p-16 text-white flex flex-col justify-center relative bg-slate-900 transition-colors">
          <Logo className="w-16 h-16 mb-8" />
          <h2 className="text-4xl font-serif font-bold mb-4">Milan</h2>
          <p className="text-lg opacity-70 italic font-light leading-relaxed">"Curating digital unions through high-precision celestial intelligence."</p>
          <div className="mt-12 flex items-center gap-4 text-emerald-500/60 font-black text-[9px] uppercase tracking-widest">
            <i className="fa-solid fa-lock"></i>
            <span>End-to-End Encryption Active</span>
          </div>
        </div>

        <div className="w-full md:w-7/12 p-8 md:p-16 bg-slate-900/60 backdrop-blur-3xl relative">
          <div className="mb-10 flex justify-between items-center">
            <h3 className="text-3xl font-bold text-white tracking-tight">{isLogin ? 'Establish Pulse' : 'Create Identity'}</h3>
            <button onClick={fillDemo} className="text-[9px] font-black uppercase text-rose-500 border border-rose-500/20 px-5 py-2.5 rounded-xl hover:bg-rose-600 hover:text-white transition-all">Demo Key</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-5 bg-rose-500/10 text-rose-500 rounded-2xl text-[10px] font-bold border border-rose-500/20 leading-relaxed uppercase tracking-wider animate-pulse">
                <i className="fa-solid fa-triangle-exclamation mr-3"></i>
                {error}
              </div>
            )}
            
            <div className="flex bg-white/5 p-1 rounded-2xl mb-8 border border-white/5">
              {[UserRole.CUSTOMER, UserRole.VIP_CONSULTANT].map(r => (
                <button 
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-4 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] transition-all ${role === r ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {r === UserRole.CUSTOMER ? 'Customer' : 'VIP Elite'}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div className="relative group">
                <i className="fa-solid fa-at absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-rose-500 transition-colors"></i>
                <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Soul Identifier (Email)" className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-sm text-white focus:outline-none focus:border-rose-500/40 transition-all" />
              </div>
              <div className="relative group">
                <i className="fa-solid fa-key absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-rose-500 transition-colors"></i>
                <input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Identity Secret" className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-sm text-white focus:outline-none focus:border-rose-500/40 transition-all" />
              </div>
            </div>

            <button disabled={isLoading} className="w-full bg-rose-600 text-white font-black py-5 rounded-2xl shadow-2xl shadow-rose-900/40 uppercase text-[10px] tracking-[0.3em] hover:bg-rose-500 hover:scale-[1.01] active:scale-95 transition-all">
              {isLoading ? 'Decrypting...' : (isLogin ? 'Sign In to Milan' : 'Forge New Identity')}
            </button>
            <div className="text-center pt-4">
              <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-rose-400 transition-colors">
                {isLogin ? "Missing Soul ID? Create One" : "Already have an identity? Connect Pulse"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
