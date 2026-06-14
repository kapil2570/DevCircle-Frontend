import React from "react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-200/80 bg-white/90 backdrop-blur-2xl py-5 px-6 mt-auto relative z-[50] shadow-[0_-8px_30px_-4px_rgba(15,23,42,0.06)] font-sans selection:bg-indigo-500/30 transition-all">
      <div className="flex flex-col items-center justify-center gap-2">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">
          Copyright © {new Date().getFullYear()} — DevCircle by SRK Industries Ltd
        </p>
        <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-indigo-200/80 to-transparent"></div>
      </div>
    </footer>
  );
};

export default Footer;