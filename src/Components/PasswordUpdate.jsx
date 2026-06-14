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
    /* FIXED: Using flex-1 and min-h-0 to contain the page within the Body shell. 
       Added overflow-y-auto to the container so it scrolls internally if needed. */
    <div className="relative flex-1 w-full flex flex-col items-center justify-center py-8 px-4 selection:bg-indigo-500/30 font-sans overflow-hidden custom-scrollbar">
      
      {/* 🎨 LIGHT PREMIUM BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-200/40 to-purple-100/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-blue-200/40 to-cyan-100/40 blur-[120px]" />
      </div>

      <div className="w-full max-w-md z-10 relative my-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-b from-indigo-50 to-white flex items-center justify-center border border-indigo-100 shadow-sm ring-1 ring-black/5">
            <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Update Password</h2>
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] font-bold mt-2">
            Secure your developer account
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/70 border border-slate-200/80 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] overflow-hidden backdrop-blur-2xl ring-1 ring-slate-900/5">
          <div className="p-8 sm:p-10">
            <div className="space-y-6">
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">Current Password</label>
                <input
                  type="password"
                  id="currentPassword"
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300"
                  value={userInput?.currentPassword || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">New Password</label>
                <input
                  type="password"
                  id="newPassword"
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300"
                  value={userInput?.newPassword || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest ml-1">Confirm New Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium shadow-sm hover:border-slate-300"
                  value={userInput?.confirmPassword || ""}
                  onChange={handleChange}
                />
              </div>
            </div>

            {errMessage && (
              <div className="mt-6 p-4 rounded-xl border border-rose-200/50 bg-rose-50/50 text-rose-600 text-sm font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 flex-shrink-0" />
                {errMessage}
              </div>
            )}

            {successMessage && (
              <div className="mt-6 p-4 rounded-xl border border-emerald-200/50 bg-emerald-50/50 text-emerald-600 text-sm font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                {successMessage}
              </div>
            )}

            <div className="mt-10">
              <button
                className={`w-full py-4 rounded-2xl font-bold tracking-wide text-sm transition-all relative overflow-hidden group cursor-pointer ${
                  successMessage 
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 ring-1 ring-inset ring-white/20 pointer-events-none" 
                  : "bg-gradient-to-b from-slate-800 to-slate-900 text-white shadow-[0_8px_20px_-6px_rgba(15,23,42,0.3)] ring-1 ring-inset ring-white/10 hover:from-slate-700 hover:to-slate-800 active:scale-[0.98]"
                }`}
                onClick={handlePasswordUpdate}
                disabled={!!successMessage}
              >
                {!successMessage && <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />}
                {successMessage ? "Updated ✓" : "Update Credentials"}
              </button>
              
              <div className="text-center mt-5">
                <button 
                  onClick={() => navigate("/profile")}
                  className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span className="translate-y-[-1px]">←</span> Cancel and return to profile
                </button>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordUpdate;