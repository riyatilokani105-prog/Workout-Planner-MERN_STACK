import { FaMoon } from "react-icons/fa";

const SleepCard = ({ average }) => {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">

      <div className="flex items-center gap-4">
        <FaMoon className="text-5xl text-indigo-400" />

        <div>
          <h2 className="text-xl font-bold">
            Weekly Average
          </h2>

          <p className="text-4xl font-bold mt-2">
            {average} hrs
          </p>
        </div>
      </div>

    </div>
  );
};

export default SleepCard;