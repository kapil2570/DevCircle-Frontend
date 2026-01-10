import React from "react";
import ConnectionRequestCard from "./ConnectionRequestCard";

const Requests = ({ requests, onAccept, onReject, openProfile }) => {

  return (
    <div className="flex justify-center px-4 py-6">
      <div className="w-full max-w-3xl space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-base-content">Requests</h1>
          <span className="text-sm text-base-content/60 pr-2">
            {requests?.length || 0} total
          </span>
        </div>
        <div className="h-[60vh] overflow-y-auto pr-2 custom-scroll">
        {Array.isArray(requests) && requests.length > 0 ? (
          requests.map((request) => (
            <ConnectionRequestCard
              key={request._id}
              request={request}
              onAccept={onAccept}
              onReject={onReject}
              openProfile={openProfile}
            />
          ))
        ) : (
          <div className="flex h-60 items-center justify-center rounded-xl bg-base-200 text-center">
            <p className="text-2xl font-semibold text-base-content/60">
              No Requests Found
            </p>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default Requests;
