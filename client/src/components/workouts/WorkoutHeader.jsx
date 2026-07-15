import { FaDumbbell } from "react-icons/fa";

const WorkoutHeader = () => {
  return (
    <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-10 flex justify-between items-center">
      <div>
        <p className="uppercase tracking-widest text-cyan-100">
          Today's Workout
        </p>

        <h1 className="text-5xl font-bold mt-3">
          Full Body Strength
        </h1>

        <p className="mt-4 text-cyan-100">
          12 Exercises • 60 Minutes
        </p>

        <button className="mt-8 bg-white text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition">
          Start Workout
        </button>
      </div>

      <FaDumbbell className="text-9xl text-white opacity-20" />
    </div>
  );
};

export default WorkoutHeader;