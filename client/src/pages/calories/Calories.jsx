import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import CaloriesCard from "../../components/cards/CaloriesCard";

import {
  addFood,
  getTodayCalories,
  getCaloriesHistory,
  deleteFood,
} from "../../api/calorieApi";

const Calories = () => {
  const [todayCalories, setTodayCalories] = useState(0);
  const [history, setHistory] = useState([]);

  const [food, setFood] = useState({
    mealType: "Breakfast",
    foodName: "",
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
  });

  useEffect(() => {
    loadCalories();
  }, []);

  const loadCalories = async () => {
    try {
      const today = await getTodayCalories();
      const historyData = await getCaloriesHistory();

      console.log(today);
      console.log(historyData);

      setTodayCalories(
        today.totalCalories ||
        today.total ||
        today.data?.totalCalories ||
        0
      );

      const list =
        historyData.history ||
        historyData.records ||
        historyData.data ||
        historyData ||
        [];

      setHistory(Array.isArray(list) ? list : []);
    } catch (err) {
      console.log(err);
      toast.error("Unable to load calories");
    }
  };

  const handleChange = (e) => {
    setFood({
      ...food,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await addFood({
        ...food,
        calories: Number(food.calories),
        protein: Number(food.protein),
        carbs: Number(food.carbs),
        fats: Number(food.fats),
      });

      toast.success("Food Added");

      setFood({
        mealType: "Breakfast",
        foodName: "",
        calories: "",
        protein: "",
        carbs: "",
        fats: "",
      });

      loadCalories();
    } catch (err) {
      toast.error("Unable to add food");
    }
  };

  const removeFood = async (id) => {
    try {
      await deleteFood(id);
      toast.success("Deleted");
      loadCalories();
    } catch {
      toast.error("Delete Failed");
    }
  };

  return (
    <div className="p-8">

      <CaloriesCard total={todayCalories} />

      <div className="bg-slate-900 rounded-2xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-5">
          Add Food
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <select
            name="mealType"
            value={food.mealType}
            onChange={handleChange}
            className="bg-slate-800 p-3 rounded-lg"
          >
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Snacks</option>
          </select>

          <input
            name="foodName"
            placeholder="Food Name"
            value={food.foodName}
            onChange={handleChange}
            className="bg-slate-800 p-3 rounded-lg"
          />

          <input
            name="calories"
            type="number"
            placeholder="Calories"
            value={food.calories}
            onChange={handleChange}
            className="bg-slate-800 p-3 rounded-lg"
          />

          <input
            name="protein"
            type="number"
            placeholder="Protein"
            value={food.protein}
            onChange={handleChange}
            className="bg-slate-800 p-3 rounded-lg"
          />

          <input
            name="carbs"
            type="number"
            placeholder="Carbs"
            value={food.carbs}
            onChange={handleChange}
            className="bg-slate-800 p-3 rounded-lg"
          />

          <input
            name="fats"
            type="number"
            placeholder="Fats"
            value={food.fats}
            onChange={handleChange}
            className="bg-slate-800 p-3 rounded-lg"
          />

        </div>

        <button
          onClick={handleSubmit}
          className="bg-orange-500 hover:bg-orange-600 mt-6 px-8 py-3 rounded-lg"
        >
          Add Food
        </button>

      </div>

      <div className="bg-slate-900 rounded-2xl mt-8 p-6">

        <h2 className="text-2xl font-bold mb-5">
          Food History
        </h2>

        {history.length === 0 ? (
          <p>No food records found.</p>
        ) : (
          history.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center py-3 border-b border-slate-700"
            >
              <div>
                <p className="font-semibold">{item.foodName}</p>
                <p className="text-gray-400 text-sm">
                  {item.mealType} • {item.calories} kcal
                </p>
              </div>

              <button
                onClick={() => removeFood(item._id)}
                className="bg-red-500 px-4 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default Calories;