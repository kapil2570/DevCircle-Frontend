import React, { useState, useEffect } from "react";

const ProfileModal = ({ user, onClose }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onClose} />

      <div className="relative z-10 w-full max-w-[400px] h-[550px] perspective" onClick={(e) => e.stopPropagation()}>
        {/* Close Interaction */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 sm:-right-12 text-slate-500 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <div className={`relative w-full h-full transition-all duration-700 transform-style-3d ${isFlipped ? "rotate-y-180" : ""}`}>
          
          {/* FRONT */}
          <div className="absolute inset-0 backface-hidden">
            <div className="h-full flex flex-col rounded-3xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
              <div className="relative h-3/5 w-full">
                <img src={user?.photoUrl} className="h-full w-full object-cover grayscale-[20%]" alt="profile" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h2 className="text-2xl font-black text-white tracking-tight">{user?.firstName} {user?.lastName}</h2>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-1">{user?.age} • {user?.gender}</p>
                <p className="mt-4 text-slate-400 text-sm italic font-light line-clamp-2 italic">"{user?.about}"</p>
                
                <button 
                  onClick={() => setIsFlipped(true)}
                  className="mt-auto w-full py-3 rounded-xl bg-slate-800 text-blue-400 text-[10px] font-black uppercase tracking-widest hover:bg-slate-700 transition-all border border-slate-700"
                >
                  View Technical Details
                </button>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 backface-hidden rotate-y-180">
            <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-8 flex flex-col shadow-2xl overflow-hidden">
              <button onClick={() => setIsFlipped(false)} className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-6 hover:text-blue-300 transition-colors">← Back to Profile</button>
              
              <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 space-y-6">
                <section>
                  <h3 className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Primary Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {user?.skills?.map(skill => (
                      <span key={skill} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-300 border border-slate-700 uppercase tracking-wider">{skill}</span>
                    ))}
                  </div>
                </section>
                <section>
                  <h3 className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">About</h3>
                  <p className="text-sm text-slate-300 font-light leading-relaxed">{user?.about}</p>
                </section>
                <section>
                  <h3 className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Experience</h3>
                  <p className="text-sm text-slate-300 font-light leading-relaxed">{user?.experience || "Not provided"}</p>
                </section>
                <section>
                  <h3 className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Goals</h3>
                  <p className="text-sm text-slate-300 font-light leading-relaxed">{user?.careerGoals || "Not provided"}</p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;