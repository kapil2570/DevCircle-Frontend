import { Link } from "react-router-dom";


const ConnectionCard = ({ user, handleMessage, openProfile }) => {
  const {
    _id,
    firstName,
    lastName,
    age,
    about,
    skills,
    photoUrl
  } = user;

  return (
    <div className="card bg-base-100 shadow-lg border-2 border-red-100 hover:shadow-xl transition-all duration-300">
      <div className="card-body p-4">
        <div className="flex items-start gap-4">
          
          {/* Profile Image */}
          <img
            src={photoUrl}
            alt={`${firstName} ${lastName}`}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-primary"
            onClick={() => openProfile(user)}
          />

          {/* Info Section */}
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-base-content">
                  {firstName} {lastName}
                  {age && (
                    <span className="text-sm text-base-content/60">
                      {" "}· {age}
                    </span>
                  )}
                </h2>

                {about && (
                  <p className="mt-1 text-sm text-base-content/70 line-clamp-2">
                    {about}
                  </p>
                )}
              </div>

              {/* Message Button */}
              <button
                className="btn btn-circle btn-outline btn-primary btn-lg"
                title="Send message"
                onClick={() => handleMessage(_id)}
              >
                💬
              </button>
            </div>

            {/* Skills */}
            {skills?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.slice(0, 6).map((skill) => (
                  <span
                    key={skill}
                    className="badge badge-outline badge-primary text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConnectionCard;
