import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import {
  FaBullseye,
  FaCheckCircle,
  FaFire,
} from "react-icons/fa";
import "react-circular-progressbar/dist/styles.css";

const GoalCard = () => {
  const progress = 75;

  return (
    <div className="relative overflow-hidden rounded-[30px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 shadow-2xl">

      {/* Background Glow */}
      <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm uppercase tracking-[3px] text-cyan-400 font-semibold">
              Daily Goal
            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">
              Progress
            </h2>

          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
            <FaBullseye size={22} />
          </div>

        </div>

        {/* Circular Progress */}

        <div className="mx-auto mt-10 h-48 w-48">

          <CircularProgressbar
            value={progress}
            text={`${progress}%`}
            styles={buildStyles({
              pathColor: "#22d3ee",
              trailColor: "#1e293b",
              textColor: "#ffffff",
              textSize: "16px",
              strokeLinecap: "round",
            })}
          />

        </div>

        {/* Status */}

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-800/40 p-5">

          <div className="flex items-center gap-3">

            <FaCheckCircle className="text-green-400 text-xl" />

            <div>

              <h3 className="font-semibold text-white">
                Great Progress!
              </h3>

              <p className="text-sm text-slate-400">
                You've completed 3 of 4 fitness goals today.
              </p>

            </div>

          </div>

        </div>

        {/* Goal Stats */}

        <div className="mt-6 space-y-4">

          <div>

            <div className="mb-2 flex justify-between text-sm">

              <span className="text-slate-400">
                Workout Completion
              </span>

              <span className="text-white font-semibold">
                75%
              </span>

            </div>

            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">

              <div className="h-full w-[75%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"></div>

            </div>

          </div>

          <div className="flex items-center justify-between rounded-2xl bg-slate-800/40 border border-slate-800 p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15">

                <FaFire className="text-orange-400" />

              </div>

              <div>

                <p className="text-sm text-slate-400">
                  Calories Burned
                </p>

                <h3 className="text-xl font-bold text-white">
                  520 kcal
                </h3>

              </div>

            </div>

            <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-400">
              +18%
            </span>

          </div>

        </div>

        {/* Footer */}

        <button className="mt-8 w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 py-4 text-white font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/30">

          Complete Today's Goal

        </button>

      </div>

    </div>
  );
};

export default GoalCard;