
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface PhotoManagerProps {
  user: UserProfile;
  onUpdate: (updatedUser: UserProfile) => void;
  onClose: () => void;
}

const PhotoManager: React.FC<PhotoManagerProps> = ({ user, onUpdate, onClose }) => {
  const [images, setImages] = useState<{ url: string; isPrimary: boolean }[]>([
    { url: user.imageUrl, isPrimary: true },
    ...(user.secondaryImages?.map(img => ({ url: img, isPrimary: false })) || [])
  ]);

  const setPrimary = (index: number) => {
    const newImages = images.map((img, i) => ({
      ...img,
      isPrimary: i === index
    }));
    setImages(newImages);

    const primary = newImages.find(img => img.isPrimary)!;
    const secondary = newImages.filter(img => !img.isPrimary).map(img => img.url);

    onUpdate({
      ...user,
      imageUrl: primary.url,
      secondaryImages: secondary
    });
  };

  const removePhoto = (index: number) => {
    if (images[index].isPrimary && images.length > 1) {
      alert("Please set another photo as primary before removing this one.");
      return;
    }
    if (images.length === 1) {
      alert("You must have at least one profile photo.");
      return;
    }

    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);

    const primary = newImages.find(img => img.isPrimary)!;
    const secondary = newImages.filter(img => !img.isPrimary).map(img => img.url);

    onUpdate({
      ...user,
      imageUrl: primary.url,
      secondaryImages: secondary
    });
  };

  const handleUpload = () => {
    // Simulated upload
    const mockUrls = [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=800&h=1000'
    ];
    const randomUrl = mockUrls[Math.floor(Math.random() * mockUrls.length)];
    
    if (images.some(img => img.url === randomUrl)) {
      alert("Photo already exists in your gallery.");
      return;
    }

    const newImages = [...images, { url: randomUrl, isPrimary: false }];
    setImages(newImages);

    const primary = newImages.find(img => img.isPrimary)!;
    const secondary = newImages.filter(img => !img.isPrimary).map(img => img.url);

    onUpdate({
      ...user,
      imageUrl: primary.url,
      secondaryImages: secondary
    });
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="max-w-4xl w-full glass rounded-[3rem] border border-rose-500/30 shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-500 flex flex-col max-h-[90vh]">
        <div className="p-8 md:p-12 border-b border-white/10 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold text-white">Gallery Vault</h2>
            <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mt-1">Manage Your Visual Identity</p>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-slate-400 hover:text-white transition-all"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((img, index) => (
              <div key={index} className="relative group aspect-[3/4] rounded-3xl overflow-hidden glass border border-white/10 shadow-lg">
                <img src={img.url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                
                {img.isPrimary && (
                  <div className="absolute top-3 left-3 bg-rose-600 text-white text-[8px] font-black px-2 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    Primary
                  </div>
                )}

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                  {!img.isPrimary && (
                    <button 
                      onClick={() => setPrimary(index)}
                      className="bg-white text-slate-950 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all"
                    >
                      Set Primary
                    </button>
                  )}
                  <button 
                    onClick={() => removePhoto(index)}
                    className="bg-rose-600/20 text-rose-500 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all border border-rose-500/30"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button 
              onClick={handleUpload}
              className="aspect-[3/4] rounded-3xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-4 hover:border-rose-500/50 hover:bg-white/5 transition-all text-slate-500 hover:text-rose-500 group"
            >
              <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <i className="fa-solid fa-plus text-xl"></i>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Upload Photo</span>
            </button>
          </div>
        </div>

        <div className="p-8 border-t border-white/10 flex justify-end gap-4">
          <button 
            onClick={onClose}
            className="bg-white text-slate-950 px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all shadow-xl"
          >
            Finished
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotoManager;
