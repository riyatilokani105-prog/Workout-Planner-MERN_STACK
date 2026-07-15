import { FaTint } from "react-icons/fa";

const WaterCard = ({ total }) => {
  const goal = 3000;
  const percentage = Math.min((total / goal) * 100, 100);

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">

      <h2 className="text-2xl font-bold mb-6">
        Today's Water Intake
      </h2>

      <div className="text-center">

        <FaTint className="text-6xl text-cyan-400 mx-auto mb-4" />

        <h1 className="text-5xl font-bold">
          {total} ml
        </h1>

      </div>

      <div className="w-full bg-slate-700 rounded-full h-4 mt-6">

        <div
          className="bg-cyan-500 h-4 rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>

      </div>

      <p className="text-center mt-3">
        {percentage.toFixed(0)}% of Goal
      </p>

    </div>
  );
};

export default WaterCard;