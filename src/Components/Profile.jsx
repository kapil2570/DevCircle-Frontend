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
    <div className="relative flex-1 w-full h-full flex flex-col items-center py-4 sm:py-6 px-4 selection:bg-indigo-500/30 font-sans overflow-hidden">
      
      {/* 🎨 LIGHT PREMIUM BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-200/40 to-purple-100/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-200/40 to-cyan-100/40 blur-[120px]" />
      </div>

      {/* FIXED: Container uses flex-1 min-h-0 to allow proper internal shrinking */}
      <div className="w-full max-w-4xl z-10 relative flex flex-col flex-1 min-h-0">
        
        {/* Header - shrink-0 keeps it from squishing */}
        <div className="mb-4 sm:mb-6 text-center shrink-0">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Profile Settings</h2>
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] font-bold mt-1.5">Professional Identity</p>
        </div>

        {/* Main Card - Uses flex-1 and min-h-0 to stretch to bottom */}
        <div className="bg-white/70 border border-slate-200/80 rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] flex flex-col flex-1 min-h-0 overflow-hidden backdrop-blur-2xl ring-1 ring-slate-900/5">
          
          {/* FIXED: This area now handles all the scrolling natively */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-8 lg:p-10">
            
            <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start mb-10">
              {/* Avatar Section */}
              <div className="relative group w-32 h-32 shrink-0 cursor-pointer">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md"></div>
                <img
                  src={profileData?.photoUrl || "https://ui-avatars.com/api/?name=User"}
                  alt="Profile"
                  className="relative h-32 w-32 rounded-full object-cover ring-4 ring-white shadow-md transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <label className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-slate-900/40 backdrop-blur-sm opacity-0 transition-all duration-300 group-hover:opacity-100 ring-4 ring-transparent group-hover:ring-white/50">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="h-7 w-7 drop-shadow-md">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  </svg>
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                </label>
              </div>

              {/* Name & Basic Info Grid */}
              <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">First Name</label>
                  <input id="firstName" value={profileData?.firstName || ""} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">Last Name</label>
                  <input id="lastName" value={profileData?.lastName || ""} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">Gender</label>
                  <select id="gender" value={profileData?.gender || ""} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300 appearance-none">
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">Age</label>
                  <input id="age" type="number" value={profileData?.age || ""} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300" />
                </div>
              </div>
            </div>

            {errMessage && (
              <div className="mb-8 p-4 rounded-xl border border-rose-200/50 bg-rose-50/50 text-rose-600 text-sm font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 flex-shrink-0" />
                {errMessage}
              </div>
            )}

            <div className="space-y-8">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">About Me</label>
                <textarea id="about" value={profileData?.about || ""} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-slate-900 h-28 resize-none focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300 custom-scrollbar" placeholder="Professional bio..." />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">Experience</label>
                  <textarea id="experience" value={profileData?.experience || ""} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-slate-900 h-36 resize-none focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300 custom-scrollbar" placeholder="Detail your work history..." />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">Career Goals</label>
                  <textarea id="careerGoals" value={profileData?.careerGoals || ""} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-slate-900 h-36 resize-none focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300 custom-scrollbar" placeholder="Where do you see yourself heading?" />
                </div>
              </div>

              <div className="space-y-3 p-5 sm:p-6 bg-slate-50/50 rounded-3xl border border-slate-200/60 shadow-inner">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">Technical Stack</label>
                <div className="flex gap-3">
                  <input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} className="flex-grow bg-white border border-slate-200/80 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm font-medium" placeholder="Add skill (e.g. Redis)" />
                  <button onClick={handleSkillAdd} className="px-6 rounded-xl bg-gradient-to-b from-slate-800 to-slate-900 text-white text-xs font-bold transition-all shadow-md hover:from-slate-700 hover:to-slate-800 active:scale-95 cursor-pointer ring-1 ring-inset ring-white/10 shrink-0">
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-3">
                  {profileData?.skills?.map((skill, index) => (
                    <Chip key={index} skill={skill} handleSkillRemove={handleSkillRemove} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 p-5 sm:p-6 bg-white/60 backdrop-blur-xl border-t border-slate-200/60 flex flex-col items-center">
            <button
              onClick={handleUpdate}
              disabled={isUpdated}
              className={`w-full max-w-sm py-4 rounded-2xl font-bold tracking-wide text-sm transition-all relative overflow-hidden group cursor-pointer ${
                isUpdated 
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 ring-1 ring-inset ring-white/20 pointer-events-none" 
                : "bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-[0_8px_20px_-6px_rgba(79,70,229,0.3)] ring-1 ring-inset ring-white/20 hover:from-indigo-600 hover:to-indigo-700 active:scale-[0.98]"
              }`}
            >
              {!isUpdated && <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />}
              {isUpdated ? "Success ✓" : "Save Changes"}
            </button>
            <button onClick={() => navigate("/passwordUpdate")} className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors cursor-pointer inline-flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              Update Credentials
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Profile;