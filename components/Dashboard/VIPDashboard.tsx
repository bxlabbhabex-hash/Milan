
import React, { useState } from 'react';
import { MOCK_USERS } from '../../constants';
import SecuritySettings from '../Settings/SecuritySettings';

const VIPDashboard: React.FC = () => {
  const [showSecurity, setShowSecurity] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-right-4">
      {showSecurity && <SecuritySettings onClose={() => setShowSecurity(false)} />}
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => setShowSecurity(true)}
            className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-all shadow-xl"
          >
            <i className="fa-solid fa-key"></i>
          </button>
          <div>
            <h2 className="text-4xl font-serif font-bold text-slate-900 dark:text-white">VIP Consultant Console</h2>
            <p className="text-slate-500 mt-2">Managing 8 High-Profile Clients Today</p>
          </div>
        </div>
        <div className="flex space-x-4">
          <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-lg flex items-center space-x-4">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-bold">VIP</div>
            <div>
              <p className="text-[8px] font-bold uppercase tracking-widest opacity-50">Assigned Clients</p>
              <p className="text-sm font-bold">Senior Consultant</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass rounded-[2.5rem] shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 dark:border-white/10 flex justify-between items-center">
              <h3 className="font-bold text-xl dark:text-white">Active Client Pipeline</h3>
              <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">4 NEW MATCHES FOUND</span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/10">
              {MOCK_USERS.map(client => (
                <div key={client.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img src={client.imageUrl} className="w-14 h-14 rounded-2xl object-cover shadow-sm" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{client.fullName}</p>
                      <p className="text-xs text-slate-500">{client.membershipLevel} Client • {client.location}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-slate-900 dark:bg-slate-700 text-white text-[10px] font-bold px-4 py-2 rounded-xl">View Matches</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
            <h4 className="text-lg font-bold mb-6">Daily Task List</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 bg-white/10 p-4 rounded-2xl border border-white/10">
                <i className="fa-solid fa-phone text-xs"></i>
                <span className="text-xs">Consult with Arjun S. @ 2PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VIPDashboard;
