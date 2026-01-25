
import React, { useState } from 'react';

interface SecuritySettingsProps {
  onClose: () => void;
}

const SecuritySettings: React.FC<SecuritySettingsProps> = ({ onClose }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return setStatus({ type: 'error', msg: 'New passwords do not match' });
    }
    
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': localStorage.getItem('ms_token') || ''
        },
        body: JSON.stringify({ currentPassword, newPassword })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Update failed');

      setStatus({ type: 'success', msg: 'Password updated successfully!' });
      setTimeout(onClose, 2000);
    } catch (err: any) {
      setStatus({ type: 'error', msg: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="max-w-md w-full glass rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-10">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-serif font-bold dark:text-white">Security Vault</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-rose-600 transition-colors">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {status && (
              <div className={`p-4 rounded-2xl flex items-center space-x-3 text-[10px] font-bold uppercase tracking-widest ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600'}`}>
                <i className={`fa-solid ${status.type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}`}></i>
                <span>{status.msg}</span>
              </div>
            )}

            <div>
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Current Phrase</label>
              <input required type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-rose-500 dark:text-white" />
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-white/10">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">New Phrase</label>
              <input required type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-rose-500 dark:text-white" />
            </div>

            <div>
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Confirm New Phrase</label>
              <input required type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-rose-500 dark:text-white" />
            </div>

            <button disabled={loading} type="submit" className="w-full bg-slate-900 dark:bg-slate-700 text-white font-bold py-5 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-[10px] uppercase tracking-[0.3em] flex items-center justify-center">
              {loading ? <i className="fa-solid fa-circle-notch animate-spin"></i> : 'Update Identity Secret'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
