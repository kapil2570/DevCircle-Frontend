import React from "react";

const ConnectionRequestCard = ({ request, reviewRequest, openProfile }) => {

  return (
    <div className="card bg-base-100 shadow-lg border-2 border-red-100 hover:shadow-xl transition-all duration-300">
      <div className="card-body p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">

          {/* Avatar */}
          <img
            src={request.fromUserId.photoUrl}
            alt={`${request.fromUserId.firstName} ${request.fromUserId.lastName}`}
            className="h-20 w-20 sm:h-16 sm:w-16 rounded-full object-cover ring-2 ring-primary mx-auto sm:mx-0"
            onClick={() => openProfile(request.fromUserId)}
          />

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <p className="text-lg font-semibold text-base-content">
              {request.fromUserId.firstName} {request.fromUserId.lastName}
            </p>
            <p className="mt-1 text-sm text-base-content/60 line-clamp-2">
              {request.fromUserId.about || "No bio provided"}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 w-full sm:w-auto">
            <button
              className="btn btn-success btn-md w-full sm:w-24 font-bold"
              onClick={() => reviewRequest(request, "accepted")}
            >
              Accept
            </button>
            <button
              className="btn btn-outline btn-error btn-md w-full sm:w-24 font-bold"
              onClick={() => reviewRequest(request, "rejected")}
            >
              Reject
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConnectionRequestCard;
