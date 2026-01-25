
import React from 'react';
import { UserProfile, VerificationStatus } from '../types';

interface ProfileCardProps {
  user: UserProfile;
  onClick: (user: UserProfile) => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user, onClick }) => {
  const isVerified = user.verificationStatus === VerificationStatus.APPROVED || user.verificationStatus === VerificationStatus.PHOTO_VERIFIED;
  const isPhotoVerified = user.verificationStatus === VerificationStatus.PHOTO_VERIFIED;

  return (
    <div 
      className="glass rounded-[2.5rem] p-3 group cursor-pointer hover:shadow-2xl hover:shadow-rose-600/10 transition-all duration-500 hover:-translate-y-3 relative overflow-hidden"
      onClick={() => onClick(user)}
    >
      {/* Floating Heart Animation on Hover */}
      <div className="hover-reveal-heart">
        <i className="fa-solid fa-heart text-4xl"></i>
      </div>

      <div className="relative h-72 rounded-[2rem] overflow-hidden">
        <img 
          src={user.imageUrl} 
          alt={user.fullName} 
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
        
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {user.isPremium && (
            <div className="glass px-3 py-1.5 rounded-xl flex items-center space-x-2 border-amber-500/20 shadow-lg shadow-amber-500/10 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-crown text-amber-500 text-[10px] animate-pulse"></i>
              <span className="text-[9px] font-black uppercase tracking-widest text-white">Elite</span>
            </div>
          )}
          
          {isPhotoVerified && (
            <div className="glass px-3 py-1.5 rounded-xl flex items-center space-x-2 border-emerald-500/20 shadow-lg shadow-emerald-500/10 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-camera-retro text-emerald-400 text-[10px]"></i>
              <span className="text-[9px] font-black uppercase tracking-widest text-white">Photo OK</span>
            </div>
          )}
        </div>

        <div className="absolute bottom-6 left-6 right-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1 group-hover:text-rose-400 transition-colors">{user.profession}</p>
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-bold font-serif group-hover:tracking-wide transition-all">{user.fullName}</h3>
            {isVerified && (
              <i className="fa-solid fa-circle-check text-blue-500 text-sm" title="Profile Verified"></i>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="flex items-center text-slate-400 text-[11px] font-bold uppercase tracking-widest mb-6 space-x-2">
           <span className="group-hover:text-white transition-colors">{user.age} yrs</span>
           <span className="opacity-30">•</span>
           <span className="group-hover:text-white transition-colors">{user.location.split(',')[0]}</span>
        </div>
        <div className="flex justify-between items-center">
          <div className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-500 group-hover:text-rose-500 group-hover:scale-125 group-hover:animate-heartbeat transition-all">
            <i className="fa-regular fa-heart"></i>
          </div>
          <button className="bg-slate-800 text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-600 hover:shadow-lg hover:shadow-rose-600/30 transition-all duration-300 relative overflow-hidden active:scale-90">
            <span className="relative z-10">Connect</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
