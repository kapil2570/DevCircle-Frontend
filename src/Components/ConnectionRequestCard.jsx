import React from "react";
import { useSelector } from "react-redux";

const ConnectionRequestCard = ({ request, onAccept, onReject }) => {

    const loggedInUserId = useSelector((store) => store.user)._id;

  // Determine the other user
  const otherUser =
    request.fromUserId._id === loggedInUserId
      ? request.toUserId
      : request.fromUserId;

  return (
    <div className="card bg-base-100 shadow-lg border-2 border-red-100 hover:shadow-xl transition-all duration-300">
      <div className="card-body p-5">
        <div className="flex items-center gap-4">

          {/* Avatar */}
          <img
            src={otherUser.photoUrl}
            alt={`${otherUser.firstName} ${otherUser.lastName}`}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-primary"
          />

          {/* Info */}
          <div className="flex-1">
            <p className="text-lg font-semibold text-base-content">
              {otherUser.firstName} {otherUser.lastName}
            </p>
            <p className="mt-1 text-sm text-base-content/60 line-clamp-2">
              {otherUser.about || "No bio provided"}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-row gap-6">
            <button
              className="btn btn-success btn-md w-24 font-bold"
              onClick={() => onAccept(request)}
            >
              Accept
            </button>
            <button
              className="btn btn-outline btn-error btn-md w-24 font-bold"
              onClick={() => onReject(request)}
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
