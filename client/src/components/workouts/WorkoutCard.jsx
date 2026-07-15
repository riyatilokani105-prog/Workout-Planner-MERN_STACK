import { FaClock, FaFire } from "react-icons/fa";

const WorkoutCard = ({ workout }) => {
  return (
    <div className="bg-slate-900 rounded-3xl overflow-hidden hover:scale-105 transition">

      <img
        src={workout.image}
        alt={workout.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-6">

        <h2 className="text-2xl font-bold">
          {workout.name}
        </h2>

        <div className="flex gap-6 mt-4 text-slate-400">

          <span className="flex items-center gap-2">
            <FaClock />
            {workout.duration}
          </span>

          <span className="flex items-center gap-2">
            <FaFire />
            {workout.calories}
          </span>

        </div>

        <button className="w-full mt-6 bg-cyan-500 py-3 rounded-xl font-semibold hover:bg-cyan-600">
          View Workout
        </button>

      </div>

    </div>
  );
};

export default WorkoutCard;