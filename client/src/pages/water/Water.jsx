import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import WaterCard from "../../components/cards/WaterCard";

import {
  addWater,
  getTodayWater,
  getWaterHistory,
  deleteWater,
} from "../../api/waterApi";

const Water = () => {
  const [today, setToday] = useState(0);
  const [history, setHistory] = useState([]);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    loadWater();
  }, []);

  const loadWater = async () => {
    try {
      const todayData = await getTodayWater();
      const historyData = await getWaterHistory();

      console.log("Today API:", todayData);
      console.log("History API:", historyData);

      // Today's total
      const total =
        todayData.total ||
        todayData.today?.total ||
        todayData.waterToday ||
        todayData.data?.total ||
        0;

      setToday(total);

      // Water History
      let historyArray = [];

      if (Array.isArray(historyData)) {
        historyArray = historyData;
      } else if (Array.isArray(historyData.history)) {
        historyArray = historyData.history;
      } else if (Array.isArray(historyData.records)) {
        historyArray = historyData.records;
      } else if (Array.isArray(historyData.data)) {
        historyArray = historyData.data;
      }

      setHistory(historyArray);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load water data");
    }
  };

  const handleAdd = async () => {
    if (!amount) {
      toast.error("Enter water amount");
      return;
    }

    try {
      await addWater({
        amount: Number(amount),
        unit: "ml",
      });

      toast.success("Water Added");

      setAmount("");

      loadWater();
    } catch (error) {
      console.error(error);
      toast.error("Unable to add water");
    }
  };

  const remove = async (id) => {
    try {
      await deleteWater(id);

      toast.success("Record Deleted");

      loadWater();
    } catch (error) {
      console.error(error);
      toast.error("Delete Failed");
    }
  };

  return (
  <div className="space-y-8">

    {/* HERO */}

    <div className="rounded-3xl bg-gradient-to-r from-sky-600 via-cyan-500 to-blue-600 p-8 relative overflow-hidden shadow-2xl">

      <div className="absolute right-8 top-6 text-8xl opacity-10">
        💧
      </div>

      <p className="uppercase tracking-[5px] text-xs text-cyan-100 font-semibold">
        Hydration Tracker
      </p>

      <h1 className="text-5xl font-extrabold mt-2 text-white">
        Water Intake
      </h1>

      <p className="text-cyan-100 mt-3 max-w-xl">
        Stay hydrated throughout the day. Track every glass of water and
        achieve your daily hydration goal.
      </p>

    </div>




    {/* STATS */}

    <div className="grid lg:grid-cols-3 gap-6">

      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-7 shadow-xl">

        <p className="text-slate-400">
          Today's Intake
        </p>

        <h2 className="text-5xl font-black text-cyan-400 mt-4">
          {today}
          <span className="text-2xl text-white ml-2">
            ml
          </span>
        </h2>

      </div>

      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-7 shadow-xl">

        <p className="text-slate-400">
          Daily Goal
        </p>

        <h2 className="text-5xl font-black text-blue-400 mt-4">
          3000
          <span className="text-2xl text-white ml-2">
            ml
          </span>
        </h2>

      </div>

      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-7 shadow-xl">

        <p className="text-slate-400">
          Progress
        </p>

        <h2 className="text-5xl font-black text-emerald-400 mt-4">
          {Math.min(Math.round((today / 3000) * 100),100)}%
        </h2>

      </div>

    </div>





    {/* PROGRESS */}

    <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-xl">

      <div className="flex justify-between mb-5">

        <h2 className="text-2xl font-bold">
          Daily Progress
        </h2>

        <span className="text-cyan-400 font-semibold">
          {today} / 3000 ml
        </span>

      </div>

      <div className="h-5 rounded-full bg-slate-800 overflow-hidden">

        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 transition-all duration-700"
          style={{
            width: `${Math.min((today / 3000) * 100,100)}%`,
          }}
        />

      </div>

    </div>





    {/* ADD WATER */}

    <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-xl">

      <h2 className="text-3xl font-bold mb-6">
        Add Water Intake
      </h2>

      <div className="flex flex-col md:flex-row gap-5">

        <input
          type="number"
          placeholder="Enter amount (ml)"
          value={amount}
          onChange={(e)=>setAmount(e.target.value)}
          className="
          flex-1
          h-14
          rounded-2xl
          bg-slate-800
          border
          border-slate-700
          px-5
          text-lg
          outline-none
          focus:border-cyan-500
          "
        />

        <button
          onClick={handleAdd}
          className="
          px-10
          rounded-2xl
          bg-gradient-to-r
          from-cyan-500
          to-blue-600
          font-semibold
          hover:scale-105
          transition
          shadow-lg
          shadow-cyan-500/20
          "
        >
          Add Water
        </button>

      </div>

    </div>






    {/* HISTORY */}

    <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-xl">

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-bold">
          Water History
        </h2>

        <span className="text-slate-400">
          {history.length} Records
        </span>

      </div>

      {
        history.length===0 ?

        (

          <div className="text-center py-20">

            <div className="text-7xl mb-5">
              💧
            </div>

            <h3 className="text-2xl font-bold">
              No Water Records
            </h3>

            <p className="text-slate-400 mt-2">
              Start tracking your hydration.
            </p>

          </div>

        )

        :

        <div className="space-y-4">

          {

            history.map((item)=>(

              <div
                key={item._id}
                className="
                flex
                justify-between
                items-center
                rounded-2xl
                bg-slate-800
                border
                border-slate-700
                p-5
                hover:border-cyan-500
                transition
                "
              >

                <div>

                  <h3 className="text-xl font-bold text-cyan-400">

                    💧 {item.amount} ml

                  </h3>

                  <p className="text-slate-400 mt-1">

                    {
                      item.createdAt
                      ?
                      new Date(item.createdAt).toLocaleString()
                      :
                      ""
                    }

                  </p>

                </div>

                <button
                  onClick={()=>remove(item._id)}
                  className="
                  px-5
                  py-2
                  rounded-xl
                  bg-red-500
                  hover:bg-red-600
                  transition
                  "
                >
                  Delete
                </button>

              </div>

            ))

          }

        </div>

      }

    </div>

  </div>
);
};
export default Water;