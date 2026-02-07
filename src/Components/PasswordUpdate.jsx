import React, { useState } from "react";
import FetchAPI from "../Helpers/FetchAPI";
import { useNavigate } from "react-router-dom";
import { removeUser } from "../Utils/userSlice";
import { removeFeed } from "../Utils/feedSlice";
import { removeConnections } from "../Utils/connectionsSlice";
import { clearConnectionRequests } from "../Utils/connectionRequestsSlice";
import { useDispatch } from "react-redux";
import { hideLoader, showLoader } from "../Utils/uiSlice";

const PasswordUpdate = () => {
  const [errMessage, setErrMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [userInput, setUserInput] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handlePasswordUpdate = async () => {
    dispatch(showLoader());
    setErrMessage("");
    setSuccessMessage("");
    try {
      await FetchAPI("profile/updatePassword", userInput, "PATCH");
      dispatch(hideLoader());
      setSuccessMessage("Security credentials updated. Redirecting...");
      
      await wait(2000);
      await FetchAPI("logout", {}, "POST");
      
      dispatch(removeUser());
      dispatch(removeFeed());
      dispatch(removeConnections());
      dispatch(clearConnectionRequests());
      navigate("/login");
    } catch (err) {
      setErrMessage(err.message || "Something went wrong");
      dispatch(hideLoader());
    }
  };

  const handleChange = (e) => {
    setErrMessage("");
    setUserInput((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  return (
    <div className="relative bg-slate-950 flex flex-col items-center py-6 px-4">
      {/* Background radial glow for a premium feel */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-md z-10">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-black text-white tracking-tight">Update Password</h2>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] font-mono mt-1">
            Secure your developer account
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl bg-opacity-80 max-h-[60vh]">
          <div className="p-8">
            <div className="space-y-5">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Current Password</label>
                <input
                  type="password"
                  id="currentPassword"
                  placeholder="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                  value={userInput?.currentPassword || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">New Password</label>
                <input
                  type="password"
                  id="newPassword"
                  placeholder="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                  value={userInput?.newPassword || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Confirm New Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                  value={userInput?.confirmPassword || ""}
                  onChange={handleChange}
                />
              </div>
            </div>

            {errMessage && (
              <div className="mt-6 p-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-[11px] font-bold text-center italic">
                {errMessage}
              </div>
            )}

            {successMessage && (
              <div className="mt-6 p-3 rounded-xl border border-green-500/20 bg-green-500/5 text-green-400 text-[11px] font-bold text-center italic">
                {successMessage}
              </div>
            )}

            <div className="mt-8">
              <button
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-2xl ${
                  successMessage 
                  ? "bg-green-600 text-white cursor-default" 
                  : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:brightness-110 active:scale-95 shadow-blue-900/20"
                }`}
                onClick={handlePasswordUpdate}
              >
                {successMessage ? "Updated ✓" : "Update Credentials"}
              </button>
              
              <button 
                onClick={() => navigate("/profile")}
                className="w-full mt-4 text-[9px] font-bold text-slate-500 uppercase tracking-widest hover:text-slate-300 transition-colors"
              >
                Cancel and return to profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordUpdate;