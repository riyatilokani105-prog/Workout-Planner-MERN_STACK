import { FaEdit, FaTrash, FaTint } from "react-icons/fa";

const DietCard = ({ diet, onDelete }) => {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">

      <h2 className="text-2xl font-bold text-cyan-400">
        {diet.title}
      </h2>

      <p className="mt-2">
        Goal : {diet.goal}
      </p>

      <p>
        Diet Type : {diet.dietType}
      </p>

      <div className="flex items-center gap-2 mt-3">
        <FaTint className="text-blue-400" />
        {diet.waterGoal} ml
      </div>

      <div className="flex gap-4 mt-5">

        <button className="bg-green-500 px-4 py-2 rounded-lg">
          <FaEdit />
        </button>

        <button
          onClick={() => onDelete(diet._id)}
          className="bg-red-500 px-4 py-2 rounded-lg"
        >
          <FaTrash />
        </button>

      </div>

    </div>
  );
};

export default DietCard;