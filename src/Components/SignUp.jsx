import React, { useState } from "react";
import FetchAPI from "../Helpers/FetchAPI";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../Utils/userSlice";
import { hideLoader, showLoader } from "../Utils/uiSlice";

const SignUp = () => {
  const [errMessage, setErrMessage] = useState("");
  const [userData, setUserData] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignUp = async () => {
    dispatch(showLoader());
    try {
      const response = await FetchAPI("signup", userData, "POST");
      dispatch(addUser(response.data));
      navigate("/profile");
    } catch (err) {
      setErrMessage(err.message || "Something went wrong");
    }
    dispatch(hideLoader());
  };

  const handleChange = (e) => {
    setErrMessage("");
    setUserData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  return (
    <div className="relative min-h-[calc(100dvh-64px)] bg-slate-950 flex flex-col items-center justify-center px-4 py-12">
      {/* Subtle background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-md z-10">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-black text-white tracking-tight">Join DevCircle</h2>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] font-mono mt-2">
            Connect with the global dev community
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl bg-opacity-80">
          <div className="p-8">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">First Name</label>
                  <input
                    id="firstName"
                    type="text"
                    placeholder="Linus"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                    value={userData?.firstName || ""}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Last Name</label>
                  <input
                    id="lastName"
                    type="text"
                    placeholder="Torvalds"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                    value={userData?.lastName || ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                <input
                  id="emailId"
                  type="email"
                  placeholder="dev@circle.com"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                  value={userData?.emailId || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                  value={userData?.password || ""}
                  onChange={handleChange}
                />
              </div>
            </div>

            {errMessage && (
              <div className="mt-6 p-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-[11px] font-bold text-center italic">
                {errMessage}
              </div>
            )}

            <div className="mt-8 space-y-4">
              <button
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-blue-900/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                onClick={handleSignUp}
              >
                Create Account
              </button>
              
              <div className="text-center">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  Already a member?{" "}
                  <button
                    onClick={() => navigate("/login")}
                    className="text-blue-400 hover:text-blue-300 transition-colors ml-1 cursor-pointer"
                  >
                    Login Now
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;