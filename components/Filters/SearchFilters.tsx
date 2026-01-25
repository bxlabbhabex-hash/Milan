
import React from 'react';
import { Religion, Gender } from '../../types';

interface FilterState {
  gender: string;
  minAge: number;
  maxAge: number;
  religion: string;
  community: string;
  motherTongue: string;
  location: string;
  minHeight: string;
  maxHeight: string;
}

interface SearchFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onSearch: () => void;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ filters, onFilterChange, onSearch }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  const religions = Object.values(Religion);
  const communities = ["Rajput", "Maratha", "Yadav", "Agarwal", "Brahmin", "Reddy", "Kapu", "Kama", "Vanniyar", "Nadar", "Iyer", "Pathan", "Patel", "Jat Sikh"];
  const tongues = ['Hindi', 'Bengali', 'Marathi', 'Telugu', 'Tamil', 'Gujarati', 'Urdu', 'Kannada', 'Odia', 'Punjabi', 'Malayalam'];
  
  // Height options from 4'0" to 7'0"
  const heightOptions = [];
  for (let ft = 4; ft <= 7; ft++) {
    for (let inch = 0; inch < 12; inch++) {
      if (ft === 7 && inch > 0) break;
      heightOptions.push(`${ft}'${inch}"`);
    }
  }

  return (
    <div className="glass bg-white/20 dark:bg-slate-800/30 p-4 md:p-8 rounded-2xl md:rounded-[3rem] border border-white/30 dark:border-white/10 shadow-2xl w-full max-w-6xl mx-auto transition-all duration-500">
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-6 items-end">
        
        <div className="space-y-1.5 md:space-y-2">
          <label className="text-[7px] md:text-[9px] font-black text-white/60 uppercase tracking-widest ml-1 md:ml-2">Looking for</label>
          <select 
            name="gender"
            value={filters.gender}
            onChange={handleChange}
            className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-xs font-bold uppercase tracking-widest border border-white/40 dark:border-white/10 focus:outline-none appearance-none cursor-pointer"
          >
            <option value="">Any Gender</option>
            <option value={Gender.FEMALE}>Bride</option>
            <option value={Gender.MALE}>Groom</option>
          </select>
        </div>

        <div className="space-y-1.5 md:space-y-2">
          <label className="text-[7px] md:text-[9px] font-black text-white/60 uppercase tracking-widest ml-1 md:ml-2">Age Range</label>
          <div className="flex items-center space-x-1 md:space-x-2">
            <input 
              type="number" 
              name="minAge" 
              placeholder="Min"
              value={filters.minAge}
              onChange={handleChange}
              className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-xs font-bold border border-white/40 dark:border-white/10 focus:outline-none"
            />
            <span className="text-white/40 font-bold">-</span>
            <input 
              type="number" 
              name="maxAge" 
              placeholder="Max"
              value={filters.maxAge}
              onChange={handleChange}
              className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-xs font-bold border border-white/40 dark:border-white/10 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5 md:space-y-2">
          <label className="text-[7px] md:text-[9px] font-black text-white/60 uppercase tracking-widest ml-1 md:ml-2">Height Range</label>
          <div className="flex items-center space-x-1 md:space-x-2">
            <select 
              name="minHeight"
              value={filters.minHeight}
              onChange={handleChange}
              className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-[10px] font-bold border border-white/40 dark:border-white/10 focus:outline-none appearance-none cursor-pointer"
            >
              <option value="">Min</option>
              {heightOptions.map(h => <option key={h} value={h}>{h}</option>)}
            </select>
            <span className="text-white/40 font-bold">-</span>
            <select 
              name="maxHeight"
              value={filters.maxHeight}
              onChange={handleChange}
              className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-[10px] font-bold border border-white/40 dark:border-white/10 focus:outline-none appearance-none cursor-pointer"
            >
              <option value="">Max</option>
              {heightOptions.map(h => <option key={h} value={h}>{h}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-1.5 md:space-y-2">
          <label className="text-[7px] md:text-[9px] font-black text-white/60 uppercase tracking-widest ml-1 md:ml-2">Religion & Community</label>
          <div className="flex flex-col space-y-2">
            <select 
              name="religion"
              value={filters.religion}
              onChange={handleChange}
              className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-xs font-bold uppercase tracking-widest border border-white/40 dark:border-white/10 focus:outline-none appearance-none cursor-pointer"
            >
              <option value="">All Religions</option>
              {religions.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <select 
              name="community"
              value={filters.community}
              onChange={handleChange}
              className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-xs font-bold uppercase tracking-widest border border-white/40 dark:border-white/10 focus:outline-none appearance-none cursor-pointer"
            >
              <option value="">All Communities</option>
              {communities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-1.5 md:space-y-2">
          <label className="text-[7px] md:text-[9px] font-black text-white/60 uppercase tracking-widest ml-1 md:ml-2">Mother Tongue</label>
          <select 
            name="motherTongue"
            value={filters.motherTongue}
            onChange={handleChange}
            className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-xs font-bold uppercase tracking-widest border border-white/40 dark:border-white/10 focus:outline-none appearance-none cursor-pointer"
          >
            <option value="">All Tongues</option>
            {tongues.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="space-y-1.5 md:space-y-2">
          <label className="text-[7px] md:text-[9px] font-black text-white/60 uppercase tracking-widest ml-1 md:ml-2">Region</label>
          <input 
            type="text" 
            name="location"
            placeholder="City or State"
            value={filters.location}
            onChange={handleChange}
            className="w-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-white rounded-xl md:rounded-2xl p-2.5 md:p-4 text-[9px] md:text-xs font-bold border border-white/40 dark:border-white/10 focus:outline-none"
          />
        </div>

        <div className="xl:col-span-6 flex justify-center mt-4">
          <button 
            onClick={onSearch}
            className="bg-rose-600 hover:bg-rose-700 text-white font-black rounded-xl md:rounded-2xl px-12 py-4 shadow-2xl transition-all hover:scale-105 active:scale-95 uppercase text-[9px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] flex items-center justify-center space-x-2 md:space-x-3 w-full sm:w-auto"
          >
            <i className="fa-solid fa-magnifying-glass text-[10px]"></i>
            <span>Search</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
