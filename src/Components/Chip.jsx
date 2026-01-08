const Chip = ({ skill, handleSkillRemove }) => {
  return (
    <div className="relative w-fit flex items-center rounded-md bg-green-600 text-black py-0.5 pl-2.5 pr-8 text-md shadow-sm font-bold">
      {skill}

      <button
        type="button"
        onClick={() => handleSkillRemove(skill)}
        className="absolute right-0.5 top-0.5 flex items-center justify-center rounded-md p-1 transition-all hover:bg-base-300/50 active:bg-base-300/50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="h-4 w-4"
        >
          <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
        </svg>
      </button>
    </div>
  );
};

export default Chip;
