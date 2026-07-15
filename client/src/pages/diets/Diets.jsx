import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FaAppleAlt,
  FaFire,
  FaTint,
  FaUtensils,
  FaPlus,
} from "react-icons/fa";

import DietCard from "../../components/cards/DietCard";
import DietForm from "../../components/forms/DietForm";

import {
  getDiets,
  createDiet,
  deleteDiet,
} from "../../api/dietApi";

const Diets = () => {
  const [diets, setDiets] = useState([]);

  useEffect(() => {
    loadDiets();
  }, []);

  const loadDiets = async () => {
    try {
      const data = await getDiets();
      setDiets(data.diets || data);
    } catch (err) {
      console.log(err);
    }
  };

  const addDiet = async (diet) => {
    try {
      await createDiet(diet);
      toast.success("Diet Created");
      loadDiets();
    } catch {
      toast.error("Unable to create diet");
    }
  };

  const removeDiet = async (id) => {
    try {
      await deleteDiet(id);
      toast.success("Diet Deleted");
      loadDiets();
    } catch {
      toast.error("Unable to delete diet");
    }
  };

  return (
    <div className="space-y-8">

      {/* HERO */}

<div className="rounded-3xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 p-10 relative overflow-hidden">      
    <div className="flex justify-between items-center flex-wrap gap-6">

          <div>

            <p className="uppercase tracking-[4px] text-sm text-white/80">
              Nutrition Planner
            </p>

            <h1 className="text-5xl font-black text-white mt-2">
              Diet Planner
            </h1>

            <p className="text-white/90 mt-4 max-w-xl">
              Build healthy eating habits, track calories,
              stay hydrated and achieve your fitness goals.
            </p>

          </div>

          <div className="hidden lg:block">

            <FaAppleAlt className="text-[140px] text-white/20" />

          </div>

        </div>

      </div>

      {/* STATS */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6">

          <div className="flex justify-between">

            <FaUtensils className="text-3xl text-cyan-400"/>

            <span className="text-green-400 text-sm">
              +12%
            </span>

          </div>

          <h2 className="text-4xl font-bold mt-6">
            {diets.length}
          </h2>

          <p className="text-slate-400 mt-2">
            Total Diet Plans
          </p>

        </div>

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6">

          <div className="flex justify-between">

            <FaFire className="text-3xl text-orange-400"/>

            <span className="text-green-400">
              2150
            </span>

          </div>

          <h2 className="text-4xl font-bold mt-6">
            2150
          </h2>

          <p className="text-slate-400 mt-2">
            Daily Calories
          </p>

        </div>

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6">

          <div className="flex justify-between">

            <FaTint className="text-3xl text-cyan-400"/>

            <span className="text-green-400">
              3L
            </span>

          </div>

          <h2 className="text-4xl font-bold mt-6">
            3L
          </h2>

          <p className="text-slate-400 mt-2">
            Water Goal
          </p>

        </div>

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6">

          <div className="flex justify-between">

            <FaAppleAlt className="text-3xl text-green-400"/>

            <span className="text-green-400">
              Healthy
            </span>

          </div>

          <h2 className="text-4xl font-bold mt-6">
            96%
          </h2>

          <p className="text-slate-400 mt-2">
            Nutrition Score
          </p>

        </div>

      </div>

      {/* ADD FORM */}

      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8">

        <div className="flex items-center gap-3 mb-6">

          <div className="h-12 w-12 rounded-2xl bg-cyan-500 flex items-center justify-center">

            <FaPlus className="text-white"/>

          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Create New Diet
            </h2>

            <p className="text-slate-400">
              Add today's meal schedule
            </p>

          </div>

        </div>

        <DietForm onSubmit={addDiet}/>

      </div>

      {/* SAVED DIETS */}

      <div>

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-3xl font-bold">
            My Diet Plans
          </h2>

          <span className="text-slate-400">
            {diets.length} Plans
          </span>

        </div>

        {diets.length === 0 ? (

          <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900 p-16 text-center">

            <FaAppleAlt className="mx-auto text-6xl text-slate-500"/>

            <h3 className="text-2xl font-bold mt-6">
              No Diet Plans Yet
            </h3>

            <p className="text-slate-400 mt-3">
              Create your first personalized meal plan.
            </p>

          </div>

        ) : (

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">

            {diets.map((diet) => (
              <DietCard
                key={diet._id}
                diet={diet}
                onDelete={removeDiet}
              />
            ))}

          </div>

        )}

      </div>

      {/* HEALTH TIPS */}

      <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-8">

        <h2 className="text-2xl font-bold mb-4">
          💡 Nutrition Tips
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div>
            <h3 className="font-semibold text-cyan-400">
              Hydration
            </h3>

            <p className="text-slate-400 mt-2">
              Drink at least 3 litres of water daily.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-green-400">
              Protein
            </h3>

            <p className="text-slate-400 mt-2">
              Consume protein with every major meal.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-orange-400">
              Healthy Habit
            </h3>

            <p className="text-slate-400 mt-2">
              Eat fruits and vegetables every day.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Diets;