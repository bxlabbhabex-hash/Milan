
import React, { useState, useEffect } from 'react';
import { MOCK_USERS } from '../constants';
import { VerificationStatus, UserProfile, UserRole, MembershipLevel } from '../types';
import { Logo } from './Navbar';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { generateAIImage } from '../services/geminiService';

type AdminSection = 
  | 'dashboard' 
  | 'user-directory' | 'roles-management' | 'status-tracking'
  | 'vip-network' | 'verification'
  | 'content-hub' | 'ai-profile-gen' | 'report-center' | 'auto-mod'
  | 'revenue-stream' | 'membership-stats' | 'vendor-subscriptions' | 'billing-logs'
  | 'security-ops' | 'security-logs';

interface MenuItem {
  id: AdminSection;
  label: string;
  icon: string;
  subItems?: { id: AdminSection; label: string }[];
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

const UserViewModal = ({ user, onClose }: { user: UserProfile, onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="max-w-4xl w-full glass rounded-[3rem] p-10 border border-white/10 shadow-2xl animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-start mb-8">
           <h3 className="text-3xl font-serif font-bold text-white">Soul Identity: {user.fullName}</h3>
           <button onClick={onClose} className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-slate-400 hover:text-white transition-all">
             <i className="fa-solid fa-xmark"></i>
           </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-6">
            <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden border border-white/10">
              <img src={user.imageUrl} className="w-full h-full object-cover" alt={user.fullName} />
            </div>
            <div className="glass p-6 rounded-2xl border-white/5">
              <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-2">Role & Access</p>
              <p className="text-sm font-bold text-white">{user.role}</p>
              <p className="text-xs text-slate-500 mt-1">{user.membershipLevel} Member</p>
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-8">
            <div className="grid grid-cols-2 gap-6">
              {[
                { l: 'Email', v: user.email },
                { l: 'Location', v: user.location },
                { l: 'Religion', v: user.religion },
                { l: 'Profession', v: user.profession },
                { l: 'Age', v: user.age },
                { l: 'Status', v: user.verificationStatus }
              ].map(item => (
                <div key={item.l} className="glass p-6 rounded-2xl border-white/5">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.l}</p>
                  <p className="text-sm font-bold text-white">{item.v}</p>
                </div>
              ))}
            </div>
            
            <div className="glass p-8 rounded-3xl border-white/5">
              <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-4">Biography</p>
              <p className="text-sm text-slate-400 leading-relaxed italic">"{user.bio || 'No bio provided.'}"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const UserEditModal = ({ user, onClose, onSave }: { user: UserProfile, onClose: () => void, onSave: (u: UserProfile) => void }) => {
  const [edited, setEdited] = useState(user);
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="max-w-2xl w-full glass rounded-[3rem] p-10 border border-emerald-500/30 shadow-2xl animate-in zoom-in-95 duration-300">
        <h3 className="text-2xl font-serif font-bold text-white mb-8 flex items-center gap-4">
          <i className="fa-solid fa-user-pen text-emerald-500"></i>
          Refine Identity: {user.fullName}
        </h3>
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Display Name</label>
            <input 
              value={edited.fullName} 
              onChange={e => setEdited({...edited, fullName: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3 text-sm text-white focus:outline-emerald-500/40"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Membership Tier</label>
            <select 
              value={edited.membershipLevel} 
              onChange={e => setEdited({...edited, membershipLevel: e.target.value as MembershipLevel})}
              className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-3 text-sm text-white focus:outline-emerald-500/40"
            >
              {Object.values(MembershipLevel).map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Verification</label>
            <select 
              value={edited.verificationStatus} 
              onChange={e => setEdited({...edited, verificationStatus: e.target.value as VerificationStatus})}
              className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-emerald-500/40"
            >
              {Object.values(VerificationStatus).map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Account Role</label>
            <select 
              value={edited.role} 
              onChange={e => setEdited({...edited, role: e.target.value as UserRole})}
              className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-emerald-500/40"
            >
              {Object.values(UserRole).map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-4">
          <button onClick={onClose} className="flex-1 py-4 rounded-2xl glass border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">Cancel</button>
          <button onClick={() => onSave(edited)} className="flex-1 py-4 rounded-2xl bg-emerald-600 text-slate-950 font-black text-[10px] uppercase tracking-widest hover:bg-emerald-400 transition-all">Synchronize Updates</button>
        </div>
      </div>
    </div>
  );
};

const AdminPanel: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AdminSection>('dashboard');
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set(['Platform', 'Identity', 'Governance']));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userList, setUserList] = useState<UserProfile[]>(MOCK_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Active' | 'Suspended'>('All');
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [viewingUser, setViewingUser] = useState<UserProfile | null>(null);
  
  const [imagePrompt, setImagePrompt] = useState('');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const [logs, setLogs] = useState<{ id: number, event: string, user: string, time: string, level: string, ip: string }[]>([]);

  const threatData = [
    { time: '00:00', attempts: 120, blocked: 118 },
    { time: '08:00', attempts: 250, blocked: 245 },
    { time: '16:00', attempts: 310, blocked: 308 },
    { time: '23:59', attempts: 380, blocked: 378 },
  ];

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users');
      if (response.ok) {
        const data = await response.json();
        if (data && Array.isArray(data)) setUserList(data);
      }
    } catch (e) {
      console.warn("API Error fetching users, using MOCK_USERS as fallback");
    }
  };

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await fetch('/api/admin/logs');
        if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
          const data = await response.json();
          setLogs(data);
        } else {
          setLogs([
            { id: 1, event: 'System Kernel Loaded', user: 'Root', time: '10:00:01', level: 'Success', ip: '127.0.0.1' },
            { id: 2, event: 'Brute Force Attempt Detected', user: 'Anonymous', time: '10:05:22', level: 'Critical', ip: '192.168.1.45' }
          ]);
        }
      } catch (e) {
        console.warn("API Error, using fallback logs");
      }
    };
    fetchLogs();
    fetchUsers();
  }, []);

  const menuGroups: MenuGroup[] = [
    {
      title: 'Platform',
      items: [{ id: 'dashboard', icon: 'fa-gauge-high', label: 'Command Center' }]
    },
    {
      title: 'Identity',
      items: [
        { 
          id: 'user-directory', 
          icon: 'fa-user-group', 
          label: 'User Management',
          subItems: [
            { id: 'user-directory', label: 'User Directory' },
            { id: 'roles-management', label: 'Roles & Permissions' },
            { id: 'status-tracking', label: 'Status History' }
          ]
        },
        { id: 'vip-network', icon: 'fa-id-badge', label: 'VIP Elite Network' },
        { id: 'verification', icon: 'fa-shield-check', label: 'Profile Verifications' },
      ]
    },
    {
      title: 'Governance',
      items: [
        { 
          id: 'report-center', 
          icon: 'fa-gavel', 
          label: 'Safety Governance',
          subItems: [
            { id: 'report-center', label: 'Safety Reports' },
            { id: 'auto-mod', label: 'Auto-Mod Config' },
          ]
        },
        { 
          id: 'content-hub', 
          icon: 'fa-photo-film', 
          label: 'Content Hub',
          subItems: [
            { id: 'content-hub', label: 'AI Profile Image Forge' },
            { id: 'ai-profile-gen', label: 'Synthetic Identities' }
          ]
        },
        { 
          id: 'revenue-stream', 
          icon: 'fa-chart-pie', 
          label: 'Financial Reports',
          subItems: [
            { id: 'revenue-stream', label: 'Revenue Analysis' },
            { id: 'vendor-subscriptions', label: 'Artisan Streams (₹)' },
            { id: 'membership-stats', label: 'Membership Tiers' },
            { id: 'billing-logs', label: 'Transaction Logs' }
          ]
        }
      ]
    },
    {
      title: 'Defense',
      items: [
        { id: 'security-ops', icon: 'fa-shield-halved', label: 'Security Protocols' },
        { id: 'security-logs', icon: 'fa-terminal', label: 'Threat Stream' },
      ]
    }
  ];

  const toggleMenu = (title: string) => {
    setExpandedMenus(prev => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  const filteredUsers = userList.filter(u => {
    const matchesSearch = u.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) || u.email?.toLowerCase().includes(searchQuery.toLowerCase());
    const isSuspended = u.verificationStatus === VerificationStatus.REJECTED;
    if (filterStatus === 'Active') return matchesSearch && !isSuspended;
    if (filterStatus === 'Suspended') return matchesSearch && isSuspended;
    return matchesSearch;
  });

  const handleDeactivateUser = async (id: string) => {
    const user = userList.find(u => u.id === id);
    if (!user) return;
    
    const nextStatus = user.verificationStatus === VerificationStatus.REJECTED 
      ? VerificationStatus.APPROVED 
      : VerificationStatus.REJECTED;

    try {
      const response = await fetch('/api/admin/update-user-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: id, status: nextStatus })
      });
      if (response.ok) fetchUsers();
    } catch (e) {
      setUserList(prev => prev.map(u => u.id === id ? { ...u, verificationStatus: nextStatus } : u));
    }
  };

  const handleSaveUser = (updated: UserProfile) => {
    setUserList(prev => prev.map(u => u.id === updated.id ? updated : u));
    setEditingUser(null);
  };

  const handleGenerateAIImage = async () => {
    if (!imagePrompt.trim()) return;
    setIsGeneratingImage(true);
    try {
      const imageUrl = await generateAIImage(imagePrompt);
      if (imageUrl) {
        setGeneratedImages(prev => [imageUrl, ...prev]);
        setImagePrompt('');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const promptPresets = [
    "Traditional North Indian Bride in Red Lehanga",
    "Modern South Indian Groom in Silk Veshti",
    "Corporate Professional Woman for VIP Profile",
    "Casual Outdoorsy Man with Himalayan Backdrop",
    "Artistic Studio Portrait with Soft Warm Lighting"
  ];

  const renderContentHub = () => (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-white">Content Hub: AI Forge</h2>
          <p className="text-xs text-slate-500 mt-2 uppercase tracking-widest font-bold">Generate diverse, high-fidelity profile visuals for testing & placeholders</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-6">
           <div className="glass rounded-[3rem] p-8 border border-white/5 space-y-8">
              <div className="space-y-4">
                 <div className="flex justify-between items-center px-2">
                   <label className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Visual Descriptor</label>
                   <button onClick={() => setImagePrompt('')} className="text-[9px] text-slate-500 hover:text-white transition-colors uppercase font-bold">Clear</button>
                 </div>
                 <textarea 
                   value={imagePrompt}
                   onChange={(e) => setImagePrompt(e.target.value)}
                   placeholder="Describe the diverse identity to forge..."
                   className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm text-white focus:outline-rose-500/40 resize-none h-40"
                 />
              </div>

              <div className="space-y-3">
                 <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-2">Diversity Presets</p>
                 <div className="flex flex-wrap gap-2">
                    {promptPresets.map(preset => (
                       <button 
                         key={preset}
                         onClick={() => setImagePrompt(preset)}
                         className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[9px] text-slate-400 font-bold hover:bg-rose-600/20 hover:text-rose-400 hover:border-rose-500/40 transition-all"
                       >
                         {preset}
                       </button>
                    ))}
                 </div>
              </div>
              
              <div className="bg-rose-500/5 border border-rose-500/20 p-6 rounded-3xl">
                 <p className="text-[9px] text-rose-400 font-bold uppercase tracking-widest mb-2">Engine: Gemini 2.5 Flash Image</p>
                 <p className="text-[11px] text-slate-500 italic leading-relaxed">"Proprietary Milan synthesis nodes initialized for diverse ethnic representation."</p>
              </div>

              <button 
                onClick={handleGenerateAIImage}
                disabled={isGeneratingImage || !imagePrompt.trim()}
                className="w-full py-5 rounded-[2rem] bg-rose-600 text-white font-black text-[10px] uppercase tracking-[0.3em] hover:bg-rose-500 transition-all shadow-xl shadow-rose-900/40 flex items-center justify-center gap-4 disabled:opacity-50"
              >
                {isGeneratingImage ? (
                  <><i className="fa-solid fa-circle-notch animate-spin"></i> Synthesizing Identity...</>
                ) : (
                  <><i className="fa-solid fa-wand-magic-sparkles"></i> Forge Asset</>
                )}
              </button>
           </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between px-2">
             <h3 className="text-xl font-bold text-white">Generated Asset Stream</h3>
             <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{generatedImages.length} High-Fidelity Results</span>
          </div>

          {generatedImages.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
               {generatedImages.map((url, i) => (
                 <div key={i} className="glass rounded-[2.5rem] p-2 border border-white/10 group relative overflow-hidden animate-in zoom-in-95 duration-500">
                    <img src={url} className="w-full aspect-square object-cover rounded-[2rem] group-hover:scale-105 transition-transform duration-700" alt="Generated" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
                       <a href={url} download={`milan-ai-asset-${i}.png`} className="w-12 h-12 bg-white text-slate-950 rounded-2xl flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all shadow-xl">
                          <i className="fa-solid fa-download"></i>
                       </a>
                       <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-white hover:bg-rose-600 transition-all">
                          <i className="fa-solid fa-heart"></i>
                       </button>
                    </div>
                 </div>
               ))}
            </div>
          ) : (
            <div className="h-[500px] glass rounded-[3rem] border border-white/5 flex flex-col items-center justify-center text-center p-12">
               <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-slate-800 text-4xl mb-6 border border-white/5">
                 <i className="fa-solid fa-images"></i>
               </div>
               <h4 className="text-xl font-serif font-bold text-slate-400 mb-2 tracking-tight">Identity Forge Idle</h4>
               <p className="text-xs text-slate-600 max-w-xs leading-relaxed uppercase tracking-widest font-bold">Input a prompt or select a preset to begin dimensional synthesis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-white">Identity Governance</h2>
          <p className="text-xs text-slate-500 mt-2 uppercase tracking-widest font-bold">Comprehensive management of platform citizens</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 w-full sm:w-auto">
            {['All', 'Active', 'Suspended'].map((s: any) => (
              <button 
                key={s} 
                onClick={() => setFilterStatus(s)}
                className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${filterStatus === s ? 'bg-emerald-600 text-slate-950 shadow-lg' : 'text-slate-500'}`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-72 group">
            <i className="fa-solid fa-magnifying-glass absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors"></i>
            <input 
              type="text" 
              placeholder="Search ID / Name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-3.5 text-sm text-white focus:outline-none focus:border-emerald-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="glass rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 border-b border-white/5 text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">
              <tr>
                <th className="px-8 py-6">Soul Details</th>
                <th className="px-8 py-6">Clearance</th>
                <th className="px-8 py-6">Status</th>
                <th className="px-8 py-6">Membership</th>
                <th className="px-8 py-6 text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredUsers.map(user => {
                const isVerified = user.verificationStatus === VerificationStatus.APPROVED || user.verificationStatus === VerificationStatus.PHOTO_VERIFIED;
                const isSuspended = user.verificationStatus === VerificationStatus.REJECTED;
                return (
                  <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-8">
                      <div className="flex items-center space-x-6">
                        <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/10 group-hover:border-emerald-500/50 transition-all relative">
                          <img src={user.imageUrl || 'https://picsum.photos/seed/placeholder/200'} className="w-full h-full object-cover" />
                          {isVerified && (
                             <div className="absolute top-1 right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center border border-slate-950 shadow-lg">
                               <i className="fa-solid fa-check text-[7px] text-white"></i>
                             </div>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white mb-1">{user.fullName || 'Nameless Being'}</p>
                          <p className="text-[10px] font-mono text-slate-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                        user.role === UserRole.ADMIN ? 'bg-rose-500/10 text-rose-500' :
                        user.role === UserRole.VIP_CONSULTANT ? 'bg-amber-500/10 text-amber-500' :
                        user.role === UserRole.VENDOR ? 'bg-amber-600/10 text-amber-600' :
                        'bg-sky-500/10 text-sky-500'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex items-center space-x-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${isSuspended ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
                        <span className={`text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 ${isSuspended ? 'text-rose-500' : 'text-emerald-500'}`}>
                          {isSuspended ? 'Suspended' : 'Verified'}
                          {isVerified && !isSuspended && (
                            <i className="fa-solid fa-circle-check text-blue-500 text-[10px]"></i>
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-300">{user.membershipLevel || MembershipLevel.FREE}</span>
                        <span className="text-[8px] text-slate-600 font-bold uppercase tracking-widest">Billing Cycle 0</span>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex justify-end space-x-3">
                        <button onClick={() => setViewingUser(user)} className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all shadow-lg" title="View Full Profile">
                          <i className="fa-solid fa-eye"></i>
                        </button>
                        <button onClick={() => setEditingUser(user)} className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-emerald-500 hover:bg-emerald-500/10 transition-all shadow-lg" title="Edit Properties">
                          <i className="fa-solid fa-pen-nib"></i>
                        </button>
                        <button 
                          onClick={() => handleDeactivateUser(user.id)}
                          className={`w-10 h-10 glass rounded-xl flex items-center justify-center transition-all ${isSuspended ? 'text-emerald-500 hover:bg-emerald-500/10' : 'text-rose-500 hover:bg-rose-500/10'}`} 
                          title={isSuspended ? "Reactivate Soul" : "Suspend Soul"}
                        >
                          <i className={`fa-solid ${isSuspended ? 'fa-user-check' : 'fa-user-slash'}`}></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {editingUser && <UserEditModal user={editingUser} onClose={() => setEditingUser(null)} onSave={handleSaveUser} />}
      {viewingUser && <UserViewModal user={viewingUser} onClose={() => setViewingUser(null)} />}
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { name: 'Active Souls', value: '12,450', icon: 'fa-heart-pulse', color: 'text-rose-500', trend: '+12% this week' },
          { name: 'Gross Revenue', value: '₹28.4L', icon: 'fa-chart-line', color: 'text-emerald-500', trend: '+5.4% from last month' },
          { name: 'Threats Neutralized', value: '1,204', icon: 'fa-shield-virus', color: 'text-amber-500', trend: 'Auto-defended 99.8%' },
          { name: 'Node Latency', value: '0.2ms', icon: 'fa-microchip', color: 'text-indigo-500', trend: 'Healthy state' },
        ].map((stat) => (
          <div key={stat.name} className="glass rounded-[2.5rem] p-8 border border-white/5 relative overflow-hidden group hover:bg-white/[0.04] transition-all">
            <div className={`absolute -right-6 -top-6 text-7xl opacity-5 group-hover:rotate-12 group-hover:opacity-10 transition-all ${stat.color}`}>
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.name}</p>
            <h2 className="text-3xl font-bold text-white mb-2">{stat.value}</h2>
            <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass rounded-[2.5rem] p-10 border border-white/5">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-bold text-white flex items-center">
              <i className="fa-solid fa-chart-area mr-4 text-emerald-500"></i>
              Traffic & Security Vectors
            </h3>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Successful</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={threatData}>
                <defs>
                  <linearGradient id="colorAttempts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="attempts" stroke="#10b981" fillOpacity={1} fill="url(#colorAttempts)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-[2.5rem] p-10 border border-emerald-500/20 bg-emerald-500/5 flex flex-col items-center justify-center text-center">
           <div className="relative w-48 h-48 mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                <circle 
                  cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" 
                  strokeDasharray={502} strokeDashoffset={502 * (1 - 0.98)} 
                  className="text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-90">
                <span className="text-4xl font-black text-white">98<span className="text-xl">%</span></span>
                <span className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.3em]">Hardened</span>
              </div>
           </div>
           <h3 className="text-xl font-bold text-white mb-2">Integrity Health</h3>
           <p className="text-xs text-slate-500 mb-8 max-w-[200px]">The platform core is currently operating at peak resistance levels.</p>
           <button 
             onClick={() => setActiveSection('security-ops')}
             className="w-full py-4 rounded-2xl bg-emerald-600 text-slate-950 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-900/20"
           >
             Access Defense Ops
           </button>
        </div>
      </div>
    </div>
  );

  const renderAIProfileGen = () => (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-white">Synthetic Identities</h2>
          <p className="text-xs text-slate-500 mt-2 uppercase tracking-widest font-bold">Generate synthetic profile data for system testing and load simulation</p>
        </div>
      </div>
      
      <div className="h-[400px] glass rounded-[3rem] border border-white/5 flex flex-col items-center justify-center text-center p-12">
         <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 text-3xl mb-6 shadow-xl shadow-emerald-900/10">
           <i className="fa-solid fa-users-gear"></i>
         </div>
         <h4 className="text-lg font-bold text-slate-400 mb-2">Simulation Module Ready</h4>
         <p className="text-xs text-slate-600 max-w-xs leading-relaxed uppercase tracking-widest mb-8">Define population parameters to synthesize citizen data.</p>
         <button className="px-10 py-4 rounded-2xl bg-emerald-600 text-slate-950 font-black text-[10px] uppercase tracking-[0.3em] hover:bg-emerald-400 transition-all">Start Batch Synthesis</button>
      </div>
    </div>
  );

  const renderVendorSubscriptions = () => (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
       <div>
          <h2 className="text-3xl font-serif font-bold text-white">Artisan Streams</h2>
          <p className="text-xs text-slate-500 mt-2 uppercase tracking-widest font-bold">Managing ₹7,999 annual subscriptions for event vendors</p>
        </div>
        <div className="glass rounded-[3rem] border border-white/5 p-10">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Active Artisans</p>
                 <p className="text-3xl font-bold text-white">124</p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Projected ARR</p>
                 <p className="text-3xl font-bold text-emerald-500">₹9.91L</p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Pending Renewals</p>
                 <p className="text-3xl font-bold text-amber-500">12</p>
              </div>
           </div>
           
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-[9px] font-black text-slate-600 uppercase tracking-widest border-b border-white/5">
                   <tr>
                      <th className="px-4 py-4">Artisan</th>
                      <th className="px-4 py-4">Category</th>
                      <th className="px-4 py-4">Last Payment</th>
                      <th className="px-4 py-4">Status</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                   {[
                     { name: 'Marigold Couture', cat: 'Apparel', date: 'Oct 12, 2024' },
                     { name: 'Palace Tents', cat: 'Structures', date: 'Nov 04, 2024' }
                   ].map((v, i) => (
                     <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-4 py-4 text-sm font-bold text-white">{v.name}</td>
                        <td className="px-4 py-4 text-xs text-slate-500">{v.cat}</td>
                        <td className="px-4 py-4 text-xs text-slate-400">{v.date}</td>
                        <td className="px-4 py-4"><span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[8px] font-black uppercase rounded-full">Paid</span></td>
                     </tr>
                   ))}
                </tbody>
              </table>
           </div>
        </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard': return renderDashboard();
      case 'user-directory':
      case 'roles-management':
      case 'status-tracking': return renderUserManagement();
      case 'content-hub': return renderContentHub();
      case 'ai-profile-gen': return renderAIProfileGen();
      case 'vendor-subscriptions': return renderVendorSubscriptions();
      case 'security-logs': return (
        <div className="glass rounded-[3rem] border border-white/5 p-8">
          <h3 className="text-2xl font-serif font-bold text-white mb-8">Threat Stream Architecture</h3>
          <div className="space-y-4">
            {logs.length > 0 ? logs.map(log => (
              <div key={log.id} className="p-6 bg-white/5 rounded-2xl flex justify-between items-center border border-white/5">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${log.level === 'Success' ? 'bg-emerald-500' : log.level === 'Critical' ? 'bg-rose-500' : 'bg-amber-500'} shadow-lg shadow-emerald-500/20`}></div>
                  <span className="text-xs text-white font-bold">{log.event}</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 font-mono">{log.time}</p>
                  <p className="text-[9px] text-slate-600 uppercase tracking-widest">{log.user || 'System'}</p>
                </div>
              </div>
            )) : (
              <div className="py-20 text-center opacity-30 italic font-serif">Awaiting dimensional event logs...</div>
            )}
          </div>
        </div>
      );
      case 'report-center':
      case 'auto-mod':
      case 'revenue-stream':
      case 'membership-stats':
      case 'billing-logs':
      default: return (
        <div className="py-24 text-center glass rounded-[3rem] border border-white/5">
          <i className="fa-solid fa-lock-keyhole text-6xl text-slate-800 mb-6 animate-pulse"></i>
          <h3 className="text-2xl font-serif font-bold text-slate-400 uppercase tracking-widest">Access Protected</h3>
          <p className="text-slate-600 text-sm mt-4">Module finalized for deployment. Access restricted to authorized Root Administrators.</p>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex transition-colors duration-500 relative">
      <aside className={`fixed inset-y-0 left-0 w-80 glass-dark z-[120] border-r border-emerald-500/10 overflow-y-auto flex flex-col p-10 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between mb-16 px-2">
           <div className="flex items-center space-x-4">
             <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
               <i className="fa-solid fa-user-shield text-xl"></i>
             </div>
             <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-white tracking-tight">Milan</span>
                <span className="text-[7px] font-black text-emerald-500 uppercase tracking-[0.4em]">Intelligence</span>
             </div>
           </div>
        </div>
        
        <div className="space-y-10 flex-grow">
           {menuGroups.map((group) => {
             const isExpanded = expandedMenus.has(group.title);
             return (
               <div key={group.title} className="space-y-4">
                 <button 
                   onClick={() => toggleMenu(group.title)}
                   className="w-full flex items-center justify-between px-4 group/header"
                 >
                   <h4 className="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em] group-hover/header:text-slate-400 transition-colors">{group.title}</h4>
                   <i className={`fa-solid fa-chevron-down text-[8px] text-slate-700 transition-transform duration-300 ${isExpanded ? 'rotate-0' : '-rotate-90'}`}></i>
                 </button>
                 
                 <div className={`space-y-2 overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    {group.items.map((item) => {
                      const isActive = activeSection === item.id || item.subItems?.some(si => si.id === activeSection);
                      return (
                        <div key={item.id} className="space-y-1">
                          <button 
                            onClick={() => {
                              if (!item.subItems) setActiveSection(item.id);
                            }}
                            className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all ${isActive ? 'bg-emerald-600 text-slate-950 font-black shadow-[0_0_20px_rgba(16,185,129,0.2)]' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                          >
                            <div className="flex items-center space-x-5">
                              <i className={`fa-solid ${item.icon} text-sm w-4`}></i>
                              <span className="text-[10px] uppercase tracking-widest">{item.label}</span>
                            </div>
                            {item.subItems && (
                               <i className={`fa-solid fa-caret-down text-[10px] opacity-50 transition-transform ${isActive ? 'rotate-180' : ''}`}></i>
                            )}
                          </button>
                          
                          {item.subItems && isActive && (
                            <div className="ml-14 space-y-1.5 py-2 animate-in slide-in-from-top-2 duration-300 border-l border-emerald-500/10 pl-4">
                               {item.subItems.map(sub => (
                                 <button 
                                   key={sub.id}
                                   onClick={() => setActiveSection(sub.id)}
                                   className={`w-full text-left px-4 py-2 rounded-xl text-[9px] uppercase tracking-widest transition-all ${activeSection === sub.id ? 'text-emerald-400 font-black bg-emerald-500/5' : 'text-slate-600 hover:text-slate-400 hover:bg-white/5'}`}
                                 >
                                   {sub.label}
                                 </button>
                               ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                 </div>
               </div>
             );
           })}
        </div>

        <div className="mt-20 pt-10 border-t border-white/5">
           <div className="flex items-center space-x-4 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 font-black text-[10px]">A</div>
              <div>
                 <p className="text-[10px] font-bold text-white">Root Admin</p>
                 <p className="text-[8px] text-emerald-500/60 uppercase">System Clearance 5</p>
              </div>
           </div>
        </div>
      </aside>

      <main className="flex-grow flex flex-col min-w-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.02),transparent)]">
        <header className="sticky top-0 z-[110] glass border-b border-emerald-500/10 p-8 flex justify-between items-center backdrop-blur-3xl">
           <div>
              <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                 <span>Central Command</span>
                 <i className="fa-solid fa-chevron-right text-[8px] opacity-30"></i>
                 <span className="text-emerald-500 capitalize">{activeSection.replace('-', ' ')}</span>
              </div>
              <h1 className="text-4xl font-serif font-bold text-white capitalize tracking-tighter">{activeSection.replace('-', ' ')}</h1>
           </div>
           
           <div className="flex items-center space-x-6">
              <button className="lg:hidden w-12 h-12 glass flex items-center justify-center text-white rounded-2xl" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                <i className={`fa-solid ${isSidebarOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
              </button>
           </div>
        </header>

        <section className="p-8 md:p-12 pb-24 max-w-7xl w-full mx-auto">
           {renderContent()}
        </section>
      </main>
    </div>
  );
};

export default AdminPanel;
