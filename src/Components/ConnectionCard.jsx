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
    <div className="group bg-slate-900 border border-slate-800 rounded-2xl hover:border-blue-500/30 transition-all duration-300 shadow-lg">
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-4">
          
          {/* Profile Image Section */}
          <div className="relative shrink-0">
            <img
              src={photoUrl}
              alt={`${firstName} ${lastName}`}
              className="h-14 w-14 rounded-full object-cover border border-slate-700 cursor-pointer hover:brightness-110 transition-all"
              onClick={() => openProfile(user)}
            />
          </div>

          {/* Content Body */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-base font-black text-white tracking-tight truncate">
                  {firstName} {lastName}
                  {age && (
                    <span className="ml-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      Age {age}
                    </span>
                  )}
                </h2>

                <p className="mt-1 text-xs text-slate-400 line-clamp-1 font-light">
                  {about || "Full-stack developer ready for the next challenge."}
                </p>
              </div>

              {/* Minimalist Message Trigger */}
              <button
                className="shrink-0 p-3 rounded-xl bg-slate-800 text-blue-400 border border-slate-700 hover:bg-slate-700 hover:text-blue-300 transition-all shadow-inner active:scale-95 cursor-pointer"
                title="Open Conversation"
                onClick={() => handleMessage(_id)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </button>
            </div>

            {/* Tech Stack Preview */}
            {skills?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[9px] font-bold text-slate-500 uppercase tracking-wider"
                  >
                    {skill}
                  </span>
                ))}
                {skills.length > 4 && (
                   <span className="text-[9px] text-slate-600 font-black flex items-center ml-1">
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