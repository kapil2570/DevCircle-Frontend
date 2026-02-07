import React from "react";
import ConnectionRequestCard from "./ConnectionRequestCard";

const Requests = ({ requests, reviewRequest, openProfile }) => {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-end justify-between px-2 mb-2">
        <h1 className="text-xl font-black text-white uppercase tracking-tighter">Pending Requests</h1>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{requests?.length || 0} Total</span>
      </div>

      <div className="h-[45vh] overflow-y-auto pr-2 custom-scrollbar space-y-4">
        {Array.isArray(requests) && requests.length > 0 ? (
          requests.map((request) => (
            <ConnectionRequestCard
              key={request._id}
              request={request}
              reviewRequest={reviewRequest}
              openProfile={openProfile}
            />
          ))
        ) : (
          <div className="flex flex-col h-64 items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/40 text-center backdrop-blur-xl">
            <span className="text-4xl mb-4 opacity-30 italic font-serif">?</span>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Queue is Empty</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Requests;