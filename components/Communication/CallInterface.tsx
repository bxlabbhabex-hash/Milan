
import React, { useEffect, useRef, useState } from 'react';
import { UserProfile } from '../../types';

interface CallInterfaceProps {
  user: UserProfile;
  type: 'voice' | 'video';
  onEnd: () => void;
}

const CallInterface: React.FC<CallInterfaceProps> = ({ user, type, onEnd }) => {
  const [callStatus, setCallStatus] = useState<'Connecting...' | 'Ringing...' | 'Connected'>('Connecting...');
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    let interval: any;
    if (callStatus === 'Connected') {
      interval = setInterval(() => setDuration(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  useEffect(() => {
    const timer1 = setTimeout(() => setCallStatus('Ringing...'), 1500);
    const timer2 = setTimeout(() => setCallStatus('Connected'), 4000);
    
    if (type === 'video') {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(s => {
          setStream(s);
          if (videoRef.current) videoRef.current.srcObject = s;
        })
        .catch(err => console.error("Media access error:", err));
    }

    return () => {
      timer1 && clearTimeout(timer1);
      timer2 && clearTimeout(timer2);
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, [type]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-[3000] flex items-center justify-center bg-slate-900 animate-in fade-in duration-500">
      {/* Background/Remote Video Placeholder */}
      <div className="absolute inset-0 overflow-hidden">
        {type === 'video' ? (
          <div className="w-full h-full relative">
             <img src={user.imageUrl} className="w-full h-full object-cover blur-2xl opacity-30" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                   <img src={user.imageUrl} className="w-48 h-48 rounded-full border-8 border-white/10 shadow-2xl mb-8 object-cover" />
                   <h2 className="text-4xl font-serif font-bold text-white mb-2">{user.fullName}</h2>
                   <p className="text-rose-400 font-black uppercase tracking-[0.4em] text-xs">{callStatus}</p>
                </div>
             </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900">
             <div className="text-center animate-pulse">
                <div className="w-48 h-48 rounded-full bg-rose-600/20 border-2 border-rose-500/30 flex items-center justify-center mx-auto mb-10">
                   <img src={user.imageUrl} className="w-40 h-40 rounded-full object-cover" />
                </div>
                <h2 className="text-4xl font-serif font-bold text-white mb-2">{user.fullName}</h2>
                <p className="text-rose-400 font-black uppercase tracking-[0.4em] text-xs">{callStatus}</p>
             </div>
          </div>
        )}
      </div>

      {/* Local Video Preview */}
      {type === 'video' && (
        <div className="absolute top-10 right-10 w-48 h-72 glass rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover mirror" />
        </div>
      )}

      {/* Controls Overlay */}
      <div className="absolute bottom-20 left-0 right-0 flex flex-col items-center space-y-12">
        {callStatus === 'Connected' && (
          <div className="glass px-6 py-2 rounded-full text-white font-black text-[10px] uppercase tracking-widest">
            {formatTime(duration)}
          </div>
        )}
        
        <div className="flex items-center space-x-8">
          <button className="w-16 h-16 glass rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <i className="fa-solid fa-microphone-slash"></i>
          </button>
          <button 
            onClick={onEnd}
            className="w-20 h-20 bg-rose-600 rounded-full flex items-center justify-center text-white text-2xl shadow-2xl shadow-rose-600/40 hover:scale-110 active:scale-90 transition-all"
          >
            <i className="fa-solid fa-phone-slash"></i>
          </button>
          <button className="w-16 h-16 glass rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <i className={`fa-solid ${type === 'video' ? 'fa-video-slash' : 'fa-volume-high'}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallInterface;
