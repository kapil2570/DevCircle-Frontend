import React from "react";
import ConnectionCard from "./ConnectionCard";

const Connections = ({ connections, onMessage, openProfile }) => {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-end justify-between px-2 mb-2">
        <h1 className="text-xl font-black text-white uppercase tracking-tighter">Your Network</h1>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{connections?.length || 0} Connections</span>
      </div>

      <div className="h-[45vh] overflow-y-auto pr-2 custom-scrollbar space-y-4">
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
          <div className="flex flex-col h-64 items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/40 text-center backdrop-blur-xl">
            <span className="text-4xl mb-4 opacity-30">🤝</span>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">No Connections Established</p>
            <button className="mt-4 text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:underline" onClick={() => window.location.href='/'}>Explore Feed</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Connections;