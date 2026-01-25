
import React, { useState } from 'react';

const ChatBox: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, send to backend
    setTimeout(() => {
      setIsOpen(false);
      setSubmitted(false);
      setFormData({ name: '', email: '', mobile: '' });
    }, 3000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[1000]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-rose-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce"
        >
          <i className="fa-solid fa-comment-dots text-2xl"></i>
        </button>
      ) : (
        <div className="w-80 glass rounded-[2rem] shadow-2xl border border-slate-100 dark:border-white/10 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-rose-600 p-6 text-white flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">Milan Help</h3>
              <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Online Now</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>
          
          <div className="p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 font-medium">Please fill in your details to start a conversation with our advisors.</p>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Name</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe" 
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-rose-500 dark:text-white dark:placeholder:text-slate-600" 
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Email</label>
                  <input 
                    required 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com" 
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-rose-500 dark:text-white dark:placeholder:text-slate-600" 
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Mobile</label>
                  <input 
                    required 
                    type="tel" 
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    placeholder="+91 98765 43210" 
                    className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-rose-500 dark:text-white dark:placeholder:text-slate-600" 
                  />
                </div>
                <button type="submit" className="w-full bg-rose-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-rose-600/20 hover:scale-[1.02] active:scale-95 transition-all">
                  Start Chat
                </button>
              </form>
            ) : (
              <div className="py-12 text-center animate-in fade-in zoom-in-95">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fa-solid fa-check text-2xl"></i>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">Thank you!</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">An advisor will contact you shortly on your mobile number.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBox;
