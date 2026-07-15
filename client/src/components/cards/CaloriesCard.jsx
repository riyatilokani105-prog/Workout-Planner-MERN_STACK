import { FaFire } from "react-icons/fa";

const CaloriesCard = ({ total }) => {
  const goal = 2000;
  const percent = Math.min((total / goal) * 100, 100);

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">

      <div className="flex items-center gap-4">

        <FaFire className="text-orange-500 text-5xl" />

        <div>

          <h2 className="text-xl font-bold">
            Today's Calories
          </h2>

          <p className="text-4xl font-bold mt-2">
            {total} kcal
          </p>

        </div>

      </div>

      <div className="w-full bg-slate-700 rounded-full h-3 mt-6">

        <div
          className="bg-orange-500 h-3 rounded-full"
          style={{ width: `${percent}%` }}
        />

      </div>

      <p className="mt-2 text-gray-400">
        Goal: 2000 kcal
      </p>

    </div>
  );
};

export default CaloriesCard;