import React, { useState } from "react";
import FetchAPI from "../Helpers/FetchAPI";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../Utils/userSlice";
import { hideLoader, showLoader } from "../Utils/uiSlice";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [errMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async () => {
    if (!emailId || !password) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    dispatch(showLoader());
    setErrorMessage("");
    try {
      const response = await FetchAPI("login", { emailId, password }, "POST");
      dispatch(addUser(response.data));
      navigate("/");
    } catch (err) {
      setErrorMessage(err.message || "Something went wrong");
    }
    dispatch(hideLoader());
  };

  return (
    <div className="relative min-h-[calc(100dvh-64px)] bg-slate-950 flex flex-col items-center justify-center px-4">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-md z-10">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-black text-white tracking-tight">DevCircle Login</h2>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] font-mono mt-2">
            Access the DevCircle Terminal
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl bg-opacity-80">
          <div className="p-8">
            <div className="space-y-5">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">
                  Email ID
                </label>
                <input
                  type="email"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
                  placeholder="dev@example.com"
                  value={emailId}
                  onChange={(e) => {
                    setErrorMessage("");
                    setEmailId(e.target.value);
                  }}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                  value={password}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  onChange={(e) => {
                    setErrorMessage("");
                    setPassword(e.target.value);
                  }}
                />
              </div>
            </div>

            {/* Error Message */}
            {errMessage && (
              <div className="mt-6 p-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-[11px] font-bold text-center italic">
                {errMessage}
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 space-y-4">
              <button
                className="w-full py-4 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-blue-900/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                onClick={handleLogin}
              >
                Authenticate
              </button>

              <div className="text-center">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  New to the circle?{" "}
                  <button
                    onClick={() => navigate("/signup")}
                    className="text-blue-400 hover:text-blue-300 transition-colors ml-1 cursor-pointer"
                  >
                    Register Now
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-8 text-center text-[9px] text-slate-600 font-mono uppercase tracking-[0.25em]">
          Secure Peer-to-Peer Encryption Active
        </p>
      </div>
    </div>
  );
};

export default Login;