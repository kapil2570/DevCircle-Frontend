import React from "react";

const ConnectionCard = ({ user, handleMessage, openProfile }) => {
  const {
    _id,
    firstName,
    lastName,
    age,
    about,
    skills,
    photoUrl
  } = user;

  return (
    <div className="group bg-white/80 backdrop-blur-xl border border-slate-200/80 rounded-2xl hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:bg-white hover:border-indigo-100 transition-all duration-300 overflow-hidden ring-1 ring-slate-900/5 selection:bg-indigo-500/30 font-sans">
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-4">
          
          {/* Profile Image Section */}
          <div className="relative shrink-0">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md pointer-events-none"></div>
            <img
              src={photoUrl}
              alt={`${firstName} ${lastName}`}
              className="relative h-14 w-14 rounded-full object-cover ring-2 ring-white shadow-sm cursor-pointer group-hover:scale-105 transition-transform duration-300 active:scale-95"
              onClick={() => openProfile(user)}
            />
          </div>

          {/* Content Body */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-base font-black text-slate-900 tracking-tight truncate">
                  {firstName} {lastName}
                  {age && (
                    <span className="ml-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest align-middle">
                      Age {age}
                    </span>
                  )}
                </h2>

                <p className="mt-1 text-xs text-slate-500 line-clamp-1 font-medium leading-relaxed">
                  {about || "Full-stack developer ready for the next challenge."}
                </p>
              </div>

              {/* Minimalist Message Trigger */}
              <button
                className="shrink-0 p-3 rounded-xl bg-white text-slate-400 border border-slate-200/80 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm active:scale-[0.98] cursor-pointer group/btn"
                title="Open Conversation"
                onClick={() => handleMessage(_id)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </button>
            </div>

            {/* Tech Stack Preview */}
            {skills?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-[9px] font-bold text-slate-600 uppercase tracking-wider shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
                {skills.length > 4 && (
                   <span className="text-[9px] text-slate-400 font-black flex items-center ml-1">
                      +{skills.length - 4} MORE
                   </span>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConnectionCard;