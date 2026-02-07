import React, { useEffect, useState } from "react";
import Chip from "./Chip";
import { useDispatch, useSelector } from "react-redux";
import FetchAPI from "../Helpers/FetchAPI";
import { addUser } from "../Utils/userSlice";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;
import imageCompression from "browser-image-compression";
import { hideLoader, showLoader } from "../Utils/uiSlice";

const Profile = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [newSkill, setNewSkill] = useState("");
  const [profileData, setProfileData] = useState({});
  const [errMessage, setErrorMessage] = useState("");
  const [isUpdated, setIsUpdated] = useState(false);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    dispatch(showLoader());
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

    dispatch(hideLoader());
  };

  const handleUpdate = async () => {
    dispatch(showLoader());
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
    dispatch(hideLoader());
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
    <div className="relative bg-slate-950 flex flex-col items-center py-6 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.03)_0%,transparent_50%)] pointer-events-none" />

      <div className="w-full max-w-3xl z-10">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-black text-white tracking-tight">Profile Settings</h2>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] font-mono">Professional Identity</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl bg-opacity-80">
          {/* Increased max-height to 65vh to reduce scroll fatigue */}
          <div className="p-6 sm:p-10 max-h-[40vh] overflow-y-auto custom-scrollbar">
            
            <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start mb-10">
              {/* Avatar Section */}
              <div className="relative group w-32 h-32 shrink-0">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-600 to-amber-500 opacity-20 blur group-hover:opacity-40 transition"></div>
                <img
                  src={profileData?.photoUrl || "https://ui-avatars.com/api/?name=User"}
                  alt="Profile"
                  className="relative h-32 w-32 rounded-full object-cover border-2 border-slate-800"
                />
                <label className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  </svg>
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                </label>
              </div>

              {/* Name & Basic Info Grid */}
              <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">First Name</label>
                  <input id="firstName" value={profileData?.firstName || ""} onChange={handleChange} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Last Name</label>
                  <input id="lastName" value={profileData?.lastName || ""} onChange={handleChange} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Gender</label>
                  <select id="gender" value={profileData?.gender || ""} onChange={handleChange} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:border-blue-500 outline-none">
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Age</label>
                  <input id="age" type="number" value={profileData?.age || ""} onChange={handleChange} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white focus:border-blue-500 outline-none" />
                </div>
              </div>
            </div>

            {errMessage && (
              <div className="mb-6 p-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-[11px] font-bold text-center italic">
                {errMessage}
              </div>
            )}

            <div className="space-y-6">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">About Me</label>
                <textarea id="about" value={profileData?.about || ""} onChange={handleChange} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white h-24 resize-none focus:border-blue-500 outline-none transition-all" placeholder="Professional bio..." />
              </div>

              {/* Two-column Layout for Text Areas to save vertical space */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Experience</label>
                  <textarea id="experience" value={profileData?.experience || ""} onChange={handleChange} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white h-32 resize-none focus:border-blue-500 outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Career Goals</label>
                  <textarea id="careerGoals" value={profileData?.careerGoals || ""} onChange={handleChange} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white h-32 resize-none focus:border-blue-500 outline-none" />
                </div>
              </div>

              {/* Skills Section */}
              <div className="space-y-3 p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Technical Stack</label>
                <div className="flex gap-2">
                  <input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} className="flex-grow bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-blue-500" placeholder="Add skill (e.g. Redis)" />
                  <button onClick={handleSkillAdd} className="px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-900/20 cursor-pointer">Add</button>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {profileData?.skills?.map((skill, index) => (
                    <Chip key={index} skill={skill} handleSkillRemove={handleSkillRemove} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-slate-900 border-t border-slate-800/50 flex flex-col items-center">
            <button
              onClick={handleUpdate}
              disabled={isUpdated}
              className={`w-full max-w-sm py-3.5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-2xl ${
                isUpdated 
                ? "bg-green-600 text-white" 
                : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:brightness-110 active:scale-95 shadow-blue-900/20 cursor-pointer"
              }`}
            >
              {isUpdated ? "Success ✓" : "Submit Changes"}
            </button>
            <button onClick={() => navigate("/passwordUpdate")} className="mt-4 text-[9px] font-bold text-slate-500 uppercase tracking-widest hover:text-blue-400 transition-colors cursor-pointer">
              Update Credentials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
