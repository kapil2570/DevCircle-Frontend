import React from 'react'

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md">
      <div className="relative">
        {/* Outer Pulsing Ring */}
        <div className="absolute -inset-4 rounded-full bg-blue-500/20 animate-ping opacity-25"></div>
        
        {/* Middle Glowing Ring */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 blur-md opacity-40 animate-pulse"></div>

        {/* The Main Spinner */}
        <div className="relative h-16 w-16 rounded-full border-t-2 border-r-2 border-blue-500 animate-spin shadow-[0_0_15px_rgba(59,130,246,0.5)]">
          {/* Center Point */}
          <div className="absolute inset-2 rounded-full border-b-2 border-l-2 border-indigo-400 opacity-50"></div>
        </div>
      </div>

      {/* Brand Label */}
      <div className="mt-8 flex flex-col items-center">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400 animate-pulse">
          Loading
        </p>
        <div className="mt-2 h-0.5 w-12 bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
      </div>
    </div>
  )
}

export default Loader