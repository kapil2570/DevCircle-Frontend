import React from "react";

const ConnectionRequestCard = ({ request, reviewRequest, openProfile }) => {
  const { fromUserId } = request;

  return (
    <div className="group bg-slate-900 border border-slate-800 rounded-2xl hover:border-slate-700 transition-all duration-300 overflow-hidden shadow-xl">
      <div className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">

          {/* Avatar Interaction */}
          <div className="relative shrink-0 mx-auto sm:mx-0">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full opacity-0 group-hover:opacity-40 transition-opacity blur-sm"></div>
            <img
              src={fromUserId.photoUrl}
              alt={`${fromUserId.firstName} ${fromUserId.lastName}`}
              className="relative h-16 w-16 rounded-full object-cover border-2 border-slate-800 cursor-pointer transition-transform active:scale-95"
              onClick={() => openProfile(fromUserId)}
            />
          </div>

          {/* Info Section */}
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-base font-black text-white tracking-tight">
              {fromUserId.firstName} {fromUserId.lastName}
            </h3>
            <p className="mt-1 text-xs text-slate-500 line-clamp-1 italic font-light">
              "{fromUserId.about || "Interested in collaborating on new projects."}"
            </p>
          </div>

          {/* Action Hub */}
          <div className="flex flex-row gap-2 w-full sm:w-auto justify-center">
            <button
              className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-950/30 hover:text-red-400 border border-slate-700 hover:border-red-500/30 transition-all cursor-pointer"
              onClick={() => reviewRequest(request, "rejected")}
            >
              Decline
            </button>
            <button
              className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-900/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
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