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
        await handleIndex();
      }, 1000);
    } catch (err) {
      console.log(err.message || "Something went wrong");
      setActionTaken(null);
      setIsErrorOccurred(true);
      setTimeout(() => {
        setIsErrorOccurred(false);
      }, 2000);
    }
    dispatch(hideLoader());
  };

  return (
    // <div className="">
    <div className="relative w-full max-w-md min-h-[calc(100dvh-10rem)] perspective">
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT SIDE */}
        <div className="absolute inset-0 backface-hidden">
          <div className="card bg-base-100 h-full shadow-md">
            <figure>
              <img
                src={user?.photoUrl}
                alt="profile"
                className="max-h-[30dvh] sm:max-h-[35vh] w-full object-contain bg-black"
              />
            </figure>

            <div className="card-body">
              <h2 className="card-title">
                {user?.firstName} {user?.lastName}
              </h2>

              {user?.age && user?.gender && (
                <p className="text-sm text-base-content/70">
                  {user?.age},{" "}
                  {user?.gender.charAt(0).toUpperCase() + user?.gender.slice(1)}
                </p>
              )}

              <p className="line-clamp-2">{user?.about}</p>

              <button
                onClick={() => setIsFlipped(true)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-base-200 py-2 text-sm font-medium text-base-content/70 hover:bg-base-300 transition"
              >
                👁 View More
              </button>

              <div className="card-actions justify-between mt-auto">
                <button
                  disabled={!!actionTaken}
                  className={`btn transition-all duration-400 ${actionTaken === "ignored" ? "bg-red-500 text-white" : "btn-warning"}`}
                  onClick={() => handleAction("ignored")}
                >
                  { actionTaken === "ignored" ? "X Ignored" : "Ignore" }
                </button>
                <button
                  disabled={!!actionTaken}
                  className={`btn transition-all duration-400 ${actionTaken === "interested" ? "bg-green-500 text-white" : "btn-primary"}`}
                  onClick={() => handleAction("interested")}
                >
                  { actionTaken === "interested" ? "✓ Request Sent" : "Interested" }
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className="card bg-base-100 h-full shadow-md">
            <div className="card-body">
              <h3 className="text-lg font-semibold">Skills</h3>
              <div className="flex flex-wrap gap-2 max-h-9 overflow-y-auto">
                {user?.skills?.length > 0 ? (
                  user?.skills.map((skill) => (
                    <span key={skill} className="badge badge-outline">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-base-content/60">
                    No skills listed
                  </span>
                )}
              </div>

              <h3 className="text-lg font-semibold mt-2">About</h3>
              <p className="text-sm text-base-content/70 max-h-13 overflow-y-auto pr-1">
                {user?.about || "Not provided"}
              </p>

              <h3 className="text-lg font-semibold mt-2">Experience</h3>
              <p className="text-sm text-base-content/70 max-h-13 overflow-y-auto pr-1">
                {user?.experience || "Not provided"}
              </p>

              <h3 className="text-lg font-semibold mt-2">Career Goals</h3>
              <p className="text-sm text-base-content/70 max-h-13 overflow-y-auto pr-1">
                {user?.careerGoals || "Not provided"}
              </p>

              <div className="mt-auto flex justify-between">
                <button
                  className="btn btn-ghost"
                  onClick={() => setIsFlipped(false)}
                >
                  ← Back
                </button>
                <button className="btn btn-primary">Interested</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    // </div>
  );
};

export default FeedCards;
