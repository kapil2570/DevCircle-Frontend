import React, { useState, useEffect } from "react";

const ProfileModal = ({ user, onClose }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-sans selection:bg-indigo-500/30">
      {/* Premium Dark Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="relative z-10 w-full max-w-[420px] h-[600px] perspective" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Interaction */}
        <button
          onClick={onClose}
          className="absolute -top-14 right-0 sm:-right-14 text-white/70 hover:text-white transition-all duration-300 hover:rotate-90 cursor-pointer drop-shadow-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <div className={`relative w-full h-full transition-all duration-700 transform-style-3d ${isFlipped ? "rotate-y-180" : ""}`}>
          
          {/* FRONT SIDE */}
          <div className="absolute inset-0 backface-hidden z-20">
            <div className="h-full flex flex-col rounded-[2.5rem] border border-slate-200/80 bg-white overflow-hidden shadow-[0_20px_60px_-15px_rgba(15,23,42,0.15)] ring-1 ring-slate-900/5">
              
              <div className="relative h-[55%] w-full bg-slate-50">
                <img src={user?.photoUrl} className="h-full w-full object-cover object-top" alt="profile" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none" />
              </div>

              <div className="px-8 py-6 flex flex-col flex-grow bg-white relative z-10">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none">
                  {user?.firstName} {user?.lastName}
                </h2>
                
                <p className="text-xs font-bold text-slate-400 mt-2.5 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  {user?.age} yrs • {user?.gender}
                </p>
                
                <p className="mt-5 text-slate-500 text-sm line-clamp-3 font-medium leading-relaxed">
                  "{user?.about || "Looking for professional collaborations and networking."}"
                </p>
                
                <button 
                  onClick={() => setIsFlipped(true)}
                  className="mt-auto w-full py-4 rounded-2xl bg-slate-50 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-slate-100 hover:text-indigo-600 transition-all border border-slate-200/80 shadow-sm active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 group"
                >
                  Technical Details
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </button>
              </div>
            </div>
          </div>

          {/* BACK SIDE */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 z-10">
            <div className="h-full rounded-[2.5rem] border border-slate-200/80 bg-white p-8 flex flex-col shadow-[0_20px_60px_-15px_rgba(15,23,42,0.15)] ring-1 ring-slate-900/5 overflow-hidden relative">
              
              {/* Subtle internal grid for back card */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none z-0"></div>

              <button 
                onClick={() => setIsFlipped(false)} 
                className="group relative z-10 flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-8 hover:text-slate-700 transition-colors cursor-pointer w-fit"
              >
                <span className="group-hover:-translate-x-1.5 transition-transform duration-300">←</span> Back to Profile
              </button>
              
              <div className="flex-grow overflow-y-auto custom-scrollbar pr-3 relative z-10 space-y-7">
                <section>
                  <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                    Primary Stack
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {user?.skills?.map(skill => (
                      <span key={skill} className="px-3.5 py-1.5 rounded-xl border border-slate-200/80 bg-slate-50 text-[11px] font-bold text-slate-700 shadow-sm cursor-default hover:border-slate-300 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
                
                <section>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">About</h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{user?.about || "Not provided"}</p>
                </section>
                
                <section>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Experience</h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{user?.experience || "Not provided"}</p>
                </section>
                
                <section>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Goals</h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{user?.careerGoals || "Not provided"}</p>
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