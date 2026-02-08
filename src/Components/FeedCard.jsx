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
        setIsFlipped(false); // Reset flip for next card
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
    <div className="relative w-full perspective">
      <div
        className={`relative w-full h-[75vh] transition-all duration-700 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT SIDE */}
        <div className="absolute inset-0 backface-hidden z-20">
          <div className="h-full flex flex-col rounded-3xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
            <div className="relative h-[60%] w-full bg-slate-950">
              <img
                src={user?.photoUrl}
                alt="profile"
                className="h-full w-full object-cover object-top grayscale-10 hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                {user?.skills?.slice(0, 3).map(skill => (
                  <span key={skill} className="px-2 py-1 text-[10px] font-bold rounded bg-blue-500/20 text-blue-300 border border-blue-400/30 backdrop-blur-md uppercase">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 flex flex-col grow">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">
                    {user?.firstName} {user?.lastName}
                  </h2>
                  <p className="text-xs font-mono text-slate-500 mt-1 uppercase tracking-widest">
                    {user?.age} • {user?.gender}
                  </p>
                </div>
                <button 
                  onClick={() => setIsFlipped(true)}
                  className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-blue-400 transition-colors cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                </button>
              </div>

              <p className="mt-3 text-slate-400 text-sm line-clamp-2 italic font-light">
                "{user?.about || "Looking for professional collaborations."}"
              </p>

              <div className="mt-auto flex gap-3 pt-4">
                <button
                  disabled={!!actionTaken}
                  onClick={() => handleAction("ignored")}
                  className={`flex-1 py-3 rounded-xl font-bold text-xs transition-all border cursor-pointer ${
                    actionTaken === "ignored" 
                    ? "bg-red-900/40 border-red-500 text-red-500" 
                    : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700"
                  }`}
                >
                  {actionTaken === "ignored" ? "Ignored" : "Ignore"}
                </button>
                <button
                  disabled={!!actionTaken}
                  onClick={() => handleAction("interested")}
                  className={`flex-1 py-3 rounded-xl font-bold text-xs transition-all shadow-lg cursor-pointer ${
                    actionTaken === "interested"
                    ? "bg-green-600 text-white"
                    : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:brightness-110 active:scale-95"
                  }`}
                >
                  {actionTaken === "interested" ? "Request Sent" : "Interested"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 z-10">
          <div className="h-full rounded-3xl border border-slate-800 bg-slate-900 p-8 flex flex-col shadow-2xl overflow-hidden">
            <button 
              onClick={() => setIsFlipped(false)} 
              className="group flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest mb-6 hover:text-blue-300 transition-colors cursor-pointer"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Profile
            </button>

            <div className="flex-grow overflow-y-auto custom-scrollbar pr-2">
              <section className="mb-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Full Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {user?.skills?.map(skill => (
                    <span key={skill} className="px-3 py-1 rounded-full border border-slate-700 bg-slate-800 text-[11px] text-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section className="mb-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">About</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">{user?.about || "Not provided"}</p>
              </section>

              <section className="mb-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Experience</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">{user?.experience || "Not provided"}</p>
              </section>

              <section className="mb-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Career Goals</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">{user?.careerGoals || "Not provided"}</p>
              </section>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-800">
              <button 
                onClick={() => { setIsFlipped(false); handleAction("interested"); }}
                className="w-full py-3 rounded-xl bg-amber-600 text-white font-bold text-sm shadow-lg shadow-amber-900/20 hover:bg-amber-500 transition-all cursor-pointer"
              >
                Connect Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedCards;