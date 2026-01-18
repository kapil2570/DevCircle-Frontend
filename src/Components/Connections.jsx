import React, { useEffect } from "react";
import ConnectionCard from "./ConnectionCard";

const Connections = ({ connections, onMessage, openProfile }) => {
  return (
    <div className="flex justify-center px-4">
      <div className="w-full max-w-3xl space-y-3">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-base-content">Connections</h1>
          <span className="text-sm text-base-content/60 pr-2">
            {connections?.length || 0} total
          </span>
        </div>

        {/* Connections List */}
        <div className="h-[calc(100vh-380px)] sm:h-[58vh] overflow-y-auto pr-2 custom-scroll">
          {Array.isArray(connections) && connections.length > 0 ? (
            <div className="space-y-4">
              {connections.map((user) => (
                <ConnectionCard
                  key={user._id}
                  user={user}
                  handleMessage = {onMessage}
                  openProfile={openProfile}
                />
              ))}
            </div>
          ) : (
            <div className="flex h-60 items-center justify-center rounded-xl bg-base-200 text-center">
              <p className="text-2xl font-semibold text-base-content/60">
                No Connections Found
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Connections;
