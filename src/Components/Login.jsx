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
    <div className="relative min-h-[calc(100dvh-64px)] bg-[#f8fafc] flex items-center justify-center p-4 md:p-8 overflow-hidden font-sans select-none selection:bg-indigo-500/30">
      
      {/* 🎨 LIGHT PREMIUM BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Crisp geometric grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        {/* Large atmospheric ambient glows */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-indigo-100/60 to-purple-50/60 blur-[120px]" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-100/60 to-cyan-50/60 blur-[120px]" />
      </div>

      {/* 🚀 MAIN HERO CONTAINER */}
      <div className="relative z-10 w-full max-w-5xl bg-white/70 backdrop-blur-2xl ring-1 ring-slate-900/5 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden min-h-[640px]">
        
        {/* 💻 LEFT PANEL: DARK PREMIUM BRANDING */}
        <div className="hidden lg:flex lg:col-span-6 relative flex-col justify-between p-12 bg-slate-950 overflow-hidden">
          {/* Internal ambient glow for the dark panel */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,_rgba(79,70,229,0.15)_0%,_transparent_60%)] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,_rgba(56,189,248,0.1)_0%,_transparent_50%)] pointer-events-none" />

          {/* Top Brand Assets */}
          <div className="relative flex items-center gap-3.5 group cursor-default">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 text-white font-black text-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] ring-1 ring-white/10">
              ⚡
            </div>
            <span className="text-2xl font-black tracking-tight text-white">
              Dev<span className="text-indigo-400">Circle</span>
              <span className="text-indigo-500 inline-block ml-0.5 animate-pulse">.</span>
            </span>
          </div>

          {/* Epic Center Content */}
          <div className="relative my-auto space-y-6 max-w-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-slate-300 text-xs font-medium tracking-wide backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Grow Together
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white leading-[1.15]">
              The social space built for <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">developers.</span>
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Connect with engineers around the world. Share your work, find solutions, and grow your network inside a beautiful peer community.
            </p>
          </div>

          {/* Premium Code Simulation Panel */}
          <div className="relative bg-[#0f172a]/80 backdrop-blur-md rounded-2xl p-5 border border-white/5 font-mono text-[11px] text-slate-400 space-y-2 shadow-2xl">
            <div className="flex gap-1.5 mb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-700/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-700/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-700/50"></div>
            </div>
            <p><span className="text-pink-400">const</span> community = <span className="text-indigo-400">join</span>(<span className="text-emerald-400">'dev-circle'</span>);</p>
            <p className="text-slate-500">📡 Status: Connected to network</p>
            <p className="text-cyan-400">✓ Ready to build something great</p>
          </div>
        </div>

        {/* 🔐 RIGHT PANEL: PRISTINE LOGIN FORM */}
        <div className="col-span-1 lg:col-span-6 flex flex-col justify-center p-8 sm:p-12 md:p-16 bg-white shadow-[-20px_0_40px_-10px_rgba(0,0,0,0.02)] z-10 rounded-l-3xl lg:rounded-l-none">
          
          {/* Mobile Brand View Only */}
          <div className="flex lg:hidden items-center gap-3 mb-10">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 text-white font-bold text-base shadow-lg shadow-indigo-500/20 ring-1 ring-black/5">
              ⚡
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">
              Dev<span className="text-indigo-600">Circle</span>
            </span>
          </div>

          {/* Heading */}
          <div className="mb-10">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Welcome Back
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-medium">
              Please log in to your account to continue.
            </p>
          </div>

          {/* Input Form Wrapper */}
          <div className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide ml-1">
                Email Address
              </label>
              <div className="relative group">
                <input
                  type="email"
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-4 py-4 text-sm text-slate-900 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300 placeholder:text-slate-400 hover:bg-slate-50 font-medium shadow-sm"
                  placeholder="you@example.com"
                  value={emailId}
                  onChange={(e) => {
                    setErrorMessage("");
                    setEmailId(e.target.value);
                  }}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide ml-1">
                Password
              </label>
              <div className="relative group">
                <input
                  type="password"
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-4 py-4 text-sm text-slate-900 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300 placeholder:text-slate-400 hover:bg-slate-50 font-medium shadow-sm"
                  placeholder="••••••••••••"
                  value={password}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  onChange={(e) => {
                    setErrorMessage("");
                    setPassword(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>

          {/* Error Message Box */}
          {errMessage && (
            <div className="mt-6 p-4 rounded-xl border border-rose-200/50 bg-rose-50/50 text-rose-600 text-sm font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 flex-shrink-0" />
              {errMessage}
            </div>
          )}

          {/* Action Interface Panel */}
          <div className="mt-8 space-y-6">
            <button
              className="w-full py-4 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 text-white text-sm font-bold tracking-wide shadow-[0_8px_20px_-6px_rgba(15,23,42,0.3)] ring-1 ring-inset ring-white/10 hover:from-slate-700 hover:to-slate-800 active:scale-[0.98] transition-all duration-200 cursor-pointer relative overflow-hidden group"
              onClick={handleLogin}
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              Log In to Dashboard
            </button>

            <div className="text-center pt-2">
              <p className="text-sm text-slate-500 font-medium">
                New to the circle?{" "}
                <button
                  onClick={() => navigate("/signup")}
                  className="text-indigo-600 hover:text-indigo-700 font-bold transition-colors cursor-pointer"
                >
                  Create an account
                </button>
              </p>
            </div>
          </div>

          {/* Footer Encryption Info */}
          <div className="mt-auto pt-10 flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure Access
            </span>
            <span>DevCircle App</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;