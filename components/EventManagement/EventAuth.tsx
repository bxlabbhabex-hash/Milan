
import React, { useState, useEffect } from 'react';
import { UserRole, EventServiceCategory } from '../../types';
import { Logo } from '../Navbar';

// Cashfree SDK Type Definition
declare var Cashfree: any;

interface EventAuthProps {
  onLogin: (role: UserRole, token?: string) => void;
}

const EventAuth: React.FC<EventAuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<EventServiceCategory>(EventServiceCategory.APPAREL);
  const [isLoading, setIsLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [cashfree, setCashfree] = useState<any>(null);

  useEffect(() => {
    // Initialize Cashfree
    if (typeof Cashfree !== 'undefined') {
      const cf = Cashfree({ mode: "sandbox" }); // Use "production" for real payments
      setCashfree(cf);
    }
  }, []);

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      setIsLoading(true);
      setTimeout(() => {
        onLogin(UserRole.VENDOR, btoa(`Vendor:${email}`));
        setIsLoading(false);
      }, 1500);
    } else {
      setShowPayment(true);
    }
  };

  const handleFinalRegistry = async () => {
    setIsLoading(true);
    try {
      // 1. Create order on backend
      const response = await fetch('api.php?action=create_order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 7999,
          customer_email: email,
          customer_phone: "9999999999", // Mock phone for now
          customer_name: businessName
        })
      });

      const orderData = await response.json();
      if (orderData.payment_session_id) {
        // 2. Open Cashfree Checkout
        let checkoutOptions = {
          paymentSessionId: orderData.payment_session_id,
          redirectTarget: "_self", // Optional: "_parent" or "_top"
        };
        
        cashfree.checkout(checkoutOptions).then((result: any) => {
          if (result.error) {
            alert(result.error.message);
            setIsLoading(false);
          }
          if (result.redirect) {
            console.log("Payment redirecting...");
          }
          if (result.paymentDetails) {
            console.log("Payment completed locally");
            // Normally verify on backend here
            onLogin(UserRole.VENDOR, btoa(`Vendor:${email}`));
          }
        });
      } else {
        throw new Error("Failed to initialize payment node");
      }
    } catch (error: any) {
      alert("Payment System Failure: " + error.message);
      setIsLoading(false);
    }
  };

  if (showPayment) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 animate-in zoom-in-95 duration-700">
        <div className="max-w-2xl w-full glass rounded-[4rem] p-12 md:p-20 text-center border border-amber-500/30 shadow-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-5 scale-150 rotate-12">
            <i className="fa-solid fa-crown text-9xl text-amber-500"></i>
          </div>
          
          <div className="w-20 h-20 bg-amber-500/10 rounded-3xl mx-auto flex items-center justify-center text-amber-500 text-3xl mb-8 border border-amber-500/20 shadow-xl">
            <i className="fa-solid fa-credit-card"></i>
          </div>
          
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Elite Activation</h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-10">
            To ensure the highest quality for our premium clientele, all Milan Artisans require a verified subscription.
          </p>
          
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-10 space-y-4">
             <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Platform Entry Fee</span>
                <span className="text-xl font-bold text-white">₹7,999 <span className="text-xs text-slate-500">/ year</span></span>
             </div>
             <div className="h-px bg-white/5"></div>
             <ul className="text-left space-y-3">
                {[
                  "Priority 'Nearby' Discovery Placement",
                  "Unlimited Portfolio Artifacts",
                  "AI Matchmaking with Elite Couples",
                  "Verified Artisan Gold Badge"
                ].map(item => (
                  <li key={item} className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <i className="fa-solid fa-circle-check text-amber-500 mr-3"></i>
                    {item}
                  </li>
                ))}
             </ul>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => setShowPayment(false)}
              className="flex-1 py-5 rounded-2xl glass border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all"
            >
              Back
            </button>
            <button 
              onClick={handleFinalRegistry}
              disabled={isLoading || !cashfree}
              className="flex-[2] bg-amber-600 text-slate-950 font-black py-5 rounded-2xl shadow-xl shadow-amber-900/20 uppercase text-[10px] tracking-[0.4em] hover:bg-amber-400 transition-all flex items-center justify-center gap-4"
            >
              {isLoading ? <i className="fa-solid fa-circle-notch animate-spin"></i> : 'Authorize Payment & Join'}
            </button>
          </div>
          
          <div className="mt-8 flex flex-col items-center space-y-4">
            <p className="text-[8px] text-slate-600 font-bold uppercase tracking-widest">Secure Transmission via Cashfree Payments</p>
            <div className="flex items-center gap-4 opacity-40">
              <i className="fa-brands fa-cc-visa text-xl"></i>
              <i className="fa-brands fa-cc-mastercard text-xl"></i>
              <i className="fa-solid fa-building-columns text-lg"></i>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 animate-in fade-in duration-1000">
      <div className="max-w-5xl w-full glass rounded-[4rem] overflow-hidden flex flex-col md:flex-row border border-white/5 shadow-3xl">
        <div className="w-full md:w-5/12 bg-slate-900 p-12 md:p-20 flex flex-col justify-center relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="h-full w-full bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:30px_30px]"></div>
          </div>
          <div className="relative z-10">
             <div className="w-16 h-16 bg-amber-500 rounded-3xl flex items-center justify-center text-slate-950 shadow-2xl mb-10">
               <i className="fa-solid fa-briefcase text-2xl"></i>
             </div>
             <h2 className="text-4xl font-serif font-bold text-white mb-6">Milan Artisan Network</h2>
             <p className="text-slate-400 font-light italic leading-relaxed text-lg">
               "Forge your business legacy by providing elite arrangements to destined souls."
             </p>
             {!isLogin && (
                <div className="mt-12 inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                   <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Premium Entry: ₹7,999 INR</p>
                </div>
             )}
          </div>
        </div>

        <div className="w-full md:w-7/12 p-10 md:p-16 relative">
          <div className="mb-12 flex justify-between items-center">
             <h3 className="text-3xl font-bold text-white tracking-tight">{isLogin ? 'Vendor Access' : 'Merchant Registry'}</h3>
             <button 
               onClick={() => setIsLogin(!isLogin)}
               className="text-[9px] font-black uppercase text-amber-500 tracking-widest"
             >
               {isLogin ? 'Switch to Registry' : 'Access Terminal'}
             </button>
          </div>

          <form onSubmit={handleInitialSubmit} className="space-y-6">
            {!isLogin && (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-2">Business Title</label>
                    <input 
                      required 
                      type="text" 
                      value={businessName} 
                      onChange={e => setBusinessName(e.target.value)}
                      placeholder="e.g. Royal Florals" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-amber-500/40" 
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-2">Service Core</label>
                    <select 
                      value={category} 
                      onChange={e => setCategory(e.target.value as EventServiceCategory)}
                      className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-amber-500/40"
                    >
                      {Object.values(EventServiceCategory).map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                 </div>
               </div>
            )}

            <div className="space-y-6">
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-2">Merchant Identifier</label>
                 <input 
                   required 
                   type="email" 
                   value={email} 
                   onChange={e => setEmail(e.target.value)}
                   placeholder="vendor@domain.com" 
                   className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-amber-500/40" 
                 />
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-2">Secure Secret</label>
                 <input 
                   required 
                   type="password" 
                   value={password} 
                   onChange={e => setPassword(e.target.value)}
                   placeholder="••••••••" 
                   className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-amber-500/40" 
                 />
              </div>
            </div>

            <button 
              disabled={isLoading}
              className="w-full bg-amber-600 text-slate-950 font-black py-5 rounded-2xl shadow-xl shadow-amber-900/20 uppercase text-[10px] tracking-[0.4em] hover:bg-amber-400 transition-all flex items-center justify-center gap-4"
            >
              {isLoading ? <i className="fa-solid fa-circle-notch animate-spin"></i> : (isLogin ? 'Authenticate Merchant' : 'Proceed to Activation')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EventAuth;
