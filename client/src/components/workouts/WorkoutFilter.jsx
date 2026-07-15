const WorkoutFilter = () => {
  return (
    <div className="flex gap-4 my-8 flex-wrap">
      <button className="bg-cyan-500 px-6 py-2 rounded-full">
        All
      </button>

      <button className="bg-slate-800 px-6 py-2 rounded-full">
        Strength
      </button>

      <button className="bg-slate-800 px-6 py-2 rounded-full">
        Cardio
      </button>

      <button className="bg-slate-800 px-6 py-2 rounded-full">
        Yoga
      </button>

      <button className="bg-slate-800 px-6 py-2 rounded-full">
        HIIT
      </button>
    </div>
  );
};

export default WorkoutFilter;