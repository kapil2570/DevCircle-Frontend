import React from "react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-900 py-4 px-6 mt-auto">
      <div className="flex flex-col items-center justify-center gap-1">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] font-mono text-center">
          Copyright © {new Date().getFullYear()} — DevCircle by SRK Industries Ltd
        </p>
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      </div>
    </footer>
  );
};

export default Footer;