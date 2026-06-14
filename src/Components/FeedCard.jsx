import React, { useState } from "react";
import FetchAPI from "../Helpers/FetchAPI";
import { hideLoader, showLoader } from "../Utils/uiSlice";
import { useDispatch } from "react-redux";

const FeedCards = ({
  user,
  currCardIndex,
  setCurrCardIndex,
  feed,
  getFeed,
  setIsErrorOccurred
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [actionTaken, setActionTaken] = useState(null);
  const dispatch = useDispatch();

  const handleIndex = async () => {
    if (currCardIndex === feed.length - 1) {
      await getFeed();
      setCurrCardIndex(0);
    } else {
      setCurrCardIndex((prev) => prev + 1);
    }
  };

  const handleAction = async (action) => {
    dispatch(showLoader());
    try {
      await FetchAPI(`request/send/${action}/${user?._id}`, {}, "POST");
      setActionTaken(action);
      setTimeout(async () => {
        setActionTaken(null);
        setIsFlipped(false);
        await handleIndex();
      }, 1000);
    } catch (err) {
      console.log(err.message || "Something went wrong");
      setActionTaken(null);
      setIsErrorOccurred(true);
      setTimeout(() => setIsErrorOccurred(false), 2000);
    }
    dispatch(hideLoader());
  };

  return (
    <div className="relative w-full perspective selection:bg-indigo-500/30 font-sans h-[600px] sm:h-[650px] max-h-[75vh]">
      <div
        className={`relative w-full h-full transition-all duration-700 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT SIDE */}
        <div className="absolute inset-0 backface-hidden z-20">
          <div className="h-full flex flex-col rounded-[2.5rem] border border-slate-200/60 bg-white/90 backdrop-blur-xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(15,23,42,0.15)] ring-1 ring-slate-900/5">
            
            {/* Image Showcase */}
            <div className="relative h-[48%] w-full bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden group">
              <img
                src={user?.photoUrl}
                alt="profile"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.classList.add('from-indigo-50', 'to-blue-100');
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent pointer-events-none" />
              
              {/* Floating Skills */}
              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap gap-2 z-10">
                {user?.skills?.slice(0, 3).map(skill => (
                  <span key={skill} className="px-3 py-1.5 text-[10px] font-black rounded-xl bg-white/80 text-slate-800 border border-white/60 backdrop-blur-md uppercase tracking-widest shadow-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Profile Info */}
            <div className="px-8 py-7 flex flex-col grow bg-white relative z-10">
              <div className="flex justify-between items-start gap-4">
                <div className="min-w-0">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none truncate">
                    {user?.firstName} {user?.lastName}
                  </h2>
                  <p className="text-[11px] font-bold text-slate-400 mt-3 uppercase tracking-[0.2em] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]"></span>
                    {user?.age ? `${user.age} YRS` : "AGE N/A"} <span className="opacity-50">•</span> {user?.gender || "UNSPECIFIED"}
                  </p>
                </div>
                <button 
                  onClick={() => setIsFlipped(true)}
                  className="shrink-0 p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-indigo-600 transition-all cursor-pointer shadow-sm ring-1 ring-slate-200/60 active:scale-95 group"
                  title="View Details"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-90 transition-transform duration-300"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                </button>
              </div>

              <p className="mt-5 text-slate-500 text-sm line-clamp-3 font-medium leading-relaxed">
                "{user?.about || "Looking for professional collaborations and networking inside the developer community."}"
              </p>

              {/* Action Buttons */}
              <div className="mt-auto flex gap-4 pt-6">
                <button
                  disabled={!!actionTaken}
                  onClick={() => handleAction("ignored")}
                  className={`flex-1 py-4 rounded-2xl font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2.5 ${
                    actionTaken === "ignored" 
                    ? "bg-rose-50 border border-rose-200 text-rose-600 shadow-inner" 
                    : "bg-white border border-slate-200/80 text-slate-500 hover:border-slate-300 hover:text-slate-800 hover:bg-slate-50 shadow-sm active:scale-[0.98]"
                  }`}
                >
                  {actionTaken === "ignored" ? (
                    "Skipped"
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                      Pass
                    </>
                  )}
                </button>
                <button
                  disabled={!!actionTaken}
                  onClick={() => handleAction("interested")}
                  className={`flex-1 py-4 rounded-2xl font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2.5 relative overflow-hidden group ${
                    actionTaken === "interested"
                    ? "bg-emerald-500 text-white ring-1 ring-inset ring-white/20 shadow-lg shadow-emerald-500/30"
                    : "bg-gradient-to-b from-indigo-500 to-indigo-600 text-white ring-1 ring-inset ring-white/20 hover:from-indigo-600 hover:to-indigo-700 active:scale-[0.98] shadow-[0_8px_20px_-6px_rgba(79,70,229,0.4)]"
                  }`}
                >
                  {!actionTaken && <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />}
                  {actionTaken === "interested" ? (
                    "Sent ✓"
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-md"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                      Connect
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 z-10">
          <div className="h-full rounded-[2.5rem] border border-slate-200/60 bg-white/95 backdrop-blur-xl p-8 flex flex-col shadow-[0_40px_80px_-20px_rgba(15,23,42,0.15)] ring-1 ring-slate-900/5 overflow-hidden relative">
            
            {/* Subtle internal grid for back card */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none z-0"></div>

            <button 
              onClick={() => setIsFlipped(false)} 
              className="group relative z-10 flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-8 hover:text-indigo-600 transition-colors cursor-pointer w-fit"
            >
              <span className="group-hover:-translate-x-1.5 transition-transform duration-300">←</span> Back to Profile
            </button>

            <div className="flex-grow overflow-y-auto custom-scrollbar pr-3 relative z-10 space-y-7">
              <section>
                <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {user?.skills?.map(skill => (
                    <span key={skill} className="px-3.5 py-1.5 rounded-xl border border-slate-200/80 bg-slate-50 text-[11px] font-bold text-slate-700 shadow-sm hover:border-slate-300 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">About</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">{user?.about || "Not provided"}</p>
              </section>

              <section>
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Experience</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">{user?.experience || "Not provided"}</p>
              </section>

              <section>
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Career Goals</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">{user?.careerGoals || "Not provided"}</p>
              </section>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100 relative z-10 shrink-0">
              <button 
                onClick={() => { setIsFlipped(false); handleAction("interested"); }}
                className="w-full py-4 rounded-2xl bg-gradient-to-b from-indigo-500 to-indigo-600 text-white font-bold text-sm shadow-[0_8px_20px_-6px_rgba(79,70,229,0.3)] ring-1 ring-inset ring-white/20 hover:from-indigo-600 hover:to-indigo-700 active:scale-[0.98] transition-all cursor-pointer relative overflow-hidden group flex items-center justify-center gap-2"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-md"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                Send Connection Request
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedCards;