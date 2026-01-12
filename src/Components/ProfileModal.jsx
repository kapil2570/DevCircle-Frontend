import { useState, useEffect } from "react";

const ProfileModal = ({ user, onClose }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Lock background scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL CARD */}
      <div
        className="relative z-10 w-105 max-w-[90%]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 rounded-full bg-base-200 p-2 hover:bg-base-300"
        >
          ✕
        </button>

        {/* Your existing flip card */}
        <div className="relative w-full h-130 perspective">
          <div
            className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
              isFlipped ? "rotate-y-180" : ""
            }`}
          >
            {/* FRONT */}
            <div className="absolute inset-0 backface-hidden">
              <div className="card bg-base-100 h-full shadow-xl">
                <figure>
                  <img
                    src={user?.photoUrl}
                    alt="profile"
                    className="h-72 w-full object-cover"
                  />
                </figure>

                <div className="card-body">
                  <h2 className="card-title">
                    {user?.firstName} {user?.lastName}
                  </h2>

                  {user?.age && user?.gender && (
                    <p className="text-sm text-base-content/70">
                      {user?.age},{" "}
                      {user?.gender.charAt(0).toUpperCase() +
                        user?.gender.slice(1)}
                    </p>
                  )}

                  <p className="line-clamp-2">{user?.about}</p>

                  <button
                    onClick={() => setIsFlipped(true)}
                    className="mt-4 w-full rounded-lg bg-base-200 py-2 text-sm font-medium hover:bg-base-300 transition"
                  >
                    👁 View More
                  </button>
                </div>
              </div>
            </div>

            {/* BACK */}
            <div className="absolute inset-0 backface-hidden rotate-y-180">
              <div className="card bg-base-100 h-full shadow-xl">
                <div className="card-body">
                  <h3 className="text-lg font-semibold">Skills</h3>

                  <div className="flex flex-wrap gap-2 max-h-11 overflow-y-auto">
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
                  <p className="text-sm text-base-content/70 max-h-17 overflow-y-auto pr-1">
                    {user?.about || "Not provided"}
                  </p>

                  <h3 className="text-lg font-semibold mt-4">Experience</h3>
                  <p className="text-sm text-base-content/70 max-h-15 overflow-y-auto">
                    {user?.experience || "Not provided"}
                  </p>

                  <h3 className="text-lg font-semibold mt-4">Career Goals</h3>
                  <p className="text-sm text-base-content/70 max-h-15 overflow-y-auto">
                    {user?.careerGoals || "Not provided"}
                  </p>

                  <div className="mt-auto">
                    <button
                      className="btn btn-ghost"
                      onClick={() => setIsFlipped(false)}
                    >
                      ← Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
