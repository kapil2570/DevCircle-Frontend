import React, { useEffect, useState } from "react";
import Chip from "./Chip";
import { useDispatch, useSelector } from "react-redux";
import FetchAPI from "../Helpers/FetchAPI";
import { addUser } from "../Utils/userSlice";
import Loader from "./Loader";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;
import imageCompression from "browser-image-compression";

const Profile = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [newSkill, setNewSkill] = useState("");
  const [profileData, setProfileData] = useState({});
  const [errMessage, setErrorMessage] = useState("");
  const [loader, setLoader] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoader(true);
    try {
      const compressedFile = await imageCompression(file, {
        maxSizeMB: 1,
        maxWidthOrHeight: 1024,
        useWebWorker: true
      });
      const formData = new FormData();
      formData.append("photo", compressedFile);
      const response = await fetch(`${BASE_URL}/profile/upload-photo`, {
        method: "PATCH",
        credentials: "include",
        body: formData,
      });
      if(!response.ok) {
        const text = await response.text();
        throw new Error(text);
      }
      const result = await response.json();
      setProfileData((prev) => ({
        ...prev,
        photoUrl: result.photoUrl,
      }));
      // dispatch(addUser(result.data));
    } catch (err) {
      setErrorMessage(err.message || "Something went wrong");
    }

    setLoader(false);
  };

  const handleUpdate = async () => {
    setLoader(true);
    try {
      const payLoad = {
        firstName: profileData?.firstName,
        lastName: profileData?.lastName,
        gender: profileData?.gender,
        age: profileData?.age,
        about: profileData?.about,
        photoUrl: profileData?.photoUrl,
        skills: profileData?.skills,
        experience: profileData?.experience,
        careerGoals: profileData?.careerGoals,
      };
      const response = await FetchAPI("profile/edit", payLoad, "PATCH");
      setIsUpdated(true);
      dispatch(addUser(response.data));
    } catch (err) {
      setErrorMessage(err.message || "Something went wrong");
    }
    setLoader(false);
    setTimeout(() => {
      setIsUpdated(false);
    }, 1000);
  };

  const handleSkillAdd = () => {
    setErrorMessage(false);
    const skill = newSkill.trim();
    if (!skill) return;

    setProfileData((prev) => {
      if (prev.skills.some((s) => s.toLowerCase() === newSkill.toLowerCase())) {
        return prev;
      }

      return {
        ...prev,
        skills: [...prev.skills, newSkill],
      };
    });
  };

  const handleSkillRemove = (skill) => {
    setErrorMessage(false);
    let skills = profileData?.skills;
    skills = skills.filter((item) => item !== skill);
    setProfileData((prev) => ({
      ...prev,
      skills,
    }));
  };

  const handleChange = (e) => {
    setErrorMessage(false);
    setProfileData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  useEffect(() => {
    setProfileData(user);
  }, [user]);

  return (
    <div className="relative">
      {loader && <Loader />}
      <div className="flex mt-3 justify-center items-center">
        <div className="card w-full max-w-md bg-base-100 shadow-sm border-2 border-amber-200">
          <div className="card-body h-[63vh] sm:h-[68vh] overflow-auto pr-2 custom-scroll">
            <div className="flex justify-center">
              <h2 className="text-2xl font-bold">Your Profile</h2>
            </div>
            <div className="flex justify-center">
              <div className="relative group w-32 h-32">
                {/* Profile image */}
                <img
                  src={profileData?.photoUrl || null}
                  alt="Profile"
                  className="h-32 w-32 rounded-full object-cover"
                />

                {/* Hover overlay */}
                <label className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                  {/* Edit icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="white"
                    className="h-6 w-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.862 3.487a2.25 2.25 0 013.182 3.182L7.5 19.213 3 21l1.787-4.5L16.862 3.487z"
                    />
                  </svg>

                  {/* Hidden file input */}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </label>
              </div>
            </div>
            {errMessage && (
              <div className="mt-4 flex items-center gap-2 rounded-md border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm text-red-300">
                <span>{errMessage}</span>
              </div>
            )}
            <div className="flex justify-between">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">First Name</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={profileData?.firstName || ""}
                  id="firstName"
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Last Name</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={profileData?.lastName || ""}
                  id="lastName"
                  onChange={handleChange}
                />
              </fieldset>
            </div>
            <div className="flex justify-between">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Email ID</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={profileData?.emailId || ""}
                  disabled
                  // id="emailId"
                  // onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  value={profileData?.password || ""}
                  disabled
                  // id="password"
                  // onChange={handleChange}
                />
                <span
                  className="cursor-pointer font-semibold text-primary hover:underline"
                  onClick={() => navigate("/passwordUpdate")}
                >
                  Change Password
                </span>
              </fieldset>
            </div>
            <div className="flex justify-between">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Gender</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={
                    profileData?.gender
                      ? profileData?.gender?.charAt(0).toUpperCase() +
                        profileData?.gender?.slice(1)
                      : ""
                  }
                  id="gender"
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Age</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  value={profileData?.age || ""}
                  id="age"
                  onChange={handleChange}
                />
              </fieldset>
            </div>
            <div className="">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">About</legend>
                <textarea
                  type="text"
                  className="textarea h-24 resize-none"
                  placeholder="Type here"
                  value={profileData?.about || ""}
                  id="about"
                  onChange={handleChange}
                />
              </fieldset>
            </div>
            <div className="flex justify-between">
              <fieldset className="fieldset w-50">
                <legend className="fieldset-legend">Experience</legend>
                <textarea
                  type="text"
                  className="textarea h-24 resize-none"
                  placeholder="Type here"
                  value={profileData?.experience || ""}
                  id="experience"
                  onChange={handleChange}
                />
              </fieldset>
              <fieldset className="fieldset w-50">
                <legend className="fieldset-legend">Career Goals</legend>
                <textarea
                  type="text"
                  className="textarea h-24 resize-none"
                  placeholder="Type here"
                  value={profileData?.careerGoals || ""}
                  id="careerGoals"
                  onChange={handleChange}
                />
              </fieldset>
            </div>
            <div className="flex items-center">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Skills</legend>
                <div className="join">
                  <div>
                    <label className="input validator join-item">
                      <input
                        type="text"
                        placeholder="Type Here"
                        value={newSkill || ""}
                        onChange={(e) => setNewSkill(e.target.value)}
                      />
                    </label>
                  </div>
                  <button
                    className="btn btn-primary join-item"
                    onClick={handleSkillAdd}
                  >
                    Add
                  </button>
                </div>
              </fieldset>
            </div>
            <div className="flex flex-wrap gap-1">
              {profileData?.skills &&
                Array.isArray(profileData.skills) &&
                profileData.skills.map((skill, index) => {
                  return (
                    <Chip
                      key={index}
                      skill={skill}
                      handleSkillRemove={handleSkillRemove}
                    />
                  );
                })}
            </div>
            {errMessage && (
              <div className="mt-4 flex items-center gap-2 rounded-md border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm text-red-300">
                <span>{errMessage}</span>
              </div>
            )}
          </div>
          
          <div className="mt-6">
            <button
              onClick={handleUpdate}
              className={`btn btn-block transition-all duration-300
      ${isUpdated ? "btn-success scale-101" : "btn-primary"}`}
            >
              {isUpdated ? "Updated ✓" : "Update"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
