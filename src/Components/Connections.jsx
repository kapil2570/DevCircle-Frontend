import React from "react";
import ConnectionCard from "./ConnectionCard";

const Connections = ({ connections, onMessage, openProfile }) => {
  return (
    <div className="w-full space-y-5">
      <div className="flex items-end justify-between px-2 sm:px-4 mb-2">
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Your Network</h1>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-200/50 px-3 py-1.5 rounded-lg border border-slate-200/80">
          {connections?.length || 0} Connections
        </span>
      </div>

      <div className="h-[45vh] sm:h-[55vh] overflow-y-auto pr-2 sm:pr-3 custom-scrollbar space-y-4 pb-4">
        {Array.isArray(connections) && connections.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {connections.map((user) => (
              <ConnectionCard
                key={user._id}
                user={user}
                handleMessage={onMessage}
                openProfile={openProfile}
              />
            ))}
          </div>
        ) : (
          /* Pristine Empty State */
          <div className="flex flex-col h-64 items-center justify-center rounded-[2rem] border-2 border-dashed border-slate-200/80 bg-white/40 text-center backdrop-blur-sm shadow-sm ring-1 ring-slate-900/5">
            <div className="w-16 h-16 mb-5 rounded-2xl bg-gradient-to-b from-indigo-50 to-white flex items-center justify-center border border-indigo-100 shadow-sm ring-1 ring-black/5">
              <span className="text-3xl">🤝</span>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">No Connections Established</p>
            <button 
              className="mt-5 px-6 py-2.5 rounded-xl text-xs font-bold bg-white text-indigo-600 border border-slate-200/80 shadow-sm hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95 transition-all cursor-pointer" 
              onClick={() => window.location.href='/'}
            >
              Explore Feed
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Connections;