import React from "react";

const Chip = ({ skill, handleSkillRemove }) => {
  return (
    <div className="group relative w-fit flex items-center rounded-lg bg-slate-800 border border-slate-700 text-slate-300 py-1 pl-3 pr-8 text-[11px] font-black uppercase tracking-wider shadow-md hover:border-blue-500/50 transition-all duration-300">
      {skill}

      <button
        type="button"
        onClick={() => handleSkillRemove(skill)}
        className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-md p-1 text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all active:scale-90 cursor-pointer"
        aria-label={`Remove ${skill}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="h-3.5 w-3.5"
        >
          <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
        </svg>
      </button>
    </div>
  );
};

export default Chip;