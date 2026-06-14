import React from "react";

const ConnectionRequestCard = ({ request, reviewRequest, openProfile }) => {
  const { fromUserId } = request;

  return (
    <div className="group bg-white/80 backdrop-blur-xl border border-slate-200/80 rounded-2xl hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:bg-white hover:border-indigo-100 transition-all duration-300 overflow-hidden ring-1 ring-slate-900/5 selection:bg-indigo-500/30 font-sans">
      <div className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">

          {/* Avatar Interaction */}
          <div className="relative shrink-0 mx-auto sm:mx-0 cursor-pointer" onClick={() => openProfile(fromUserId)}>
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md"></div>
            <img
              src={fromUserId?.photoUrl}
              alt={`${fromUserId?.firstName} ${fromUserId?.lastName}`}
              className="relative h-16 w-16 rounded-full object-cover ring-2 ring-white shadow-sm transition-transform duration-300 group-hover:scale-105 active:scale-95"
            />
          </div>

          {/* Info Section */}
          <div className="flex-1 text-center sm:text-left">
            <h3 
              className="text-base font-black text-slate-900 tracking-tight cursor-pointer hover:text-indigo-600 transition-colors inline-block"
              onClick={() => openProfile(fromUserId)}
            >
              {fromUserId?.firstName} {fromUserId?.lastName}
            </h3>
            <p className="mt-1 text-xs text-slate-500 line-clamp-1 font-medium leading-relaxed">
              "{fromUserId?.about || "Interested in collaborating on new projects."}"
            </p>
          </div>

          {/* Action Hub */}
          <div className="flex flex-row gap-3 w-full sm:w-auto justify-center mt-1 sm:mt-0">
            <button
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-white text-slate-600 text-[10px] font-bold uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600 border border-slate-200/80 hover:border-rose-200 shadow-sm transition-all cursor-pointer active:scale-[0.98]"
              onClick={() => reviewRequest(request, "rejected")}
            >
              Decline
            </button>
            <button
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest shadow-[0_8px_20px_-6px_rgba(79,70,229,0.3)] ring-1 ring-inset ring-white/20 hover:from-indigo-600 hover:to-indigo-700 active:scale-[0.98] transition-all cursor-pointer"
              onClick={() => reviewRequest(request, "accepted")}
            >
              Accept
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConnectionRequestCard;