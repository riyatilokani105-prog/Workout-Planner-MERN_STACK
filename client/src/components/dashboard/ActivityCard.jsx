import CountUp from "react-countup";
import { FaArrowTrendUp } from "react-icons/fa6";

const ActivityCard = ({
  title,
  value,
  unit,
  icon,
  color,
}) => {
  return (
    <div className="group relative overflow-hidden rounded-[30px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-cyan-500/10">

      {/* Background Glow */}
      <div
        className="absolute -top-12 -right-12 h-40 w-40 rounded-full opacity-20 blur-3xl"
        style={{ background: color }}
      ></div>

      {/* Header */}

      <div className="relative z-10 flex items-center justify-between">

        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:rotate-6"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}BB)`,
          }}
        >
          {icon}
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-400">
          <FaArrowTrendUp />
          +12%
        </div>

      </div>

      {/* Title */}

      <div className="relative z-10 mt-8">

        <p className="text-sm uppercase tracking-[3px] text-slate-400">
          {title}
        </p>

        <h2 className="mt-3 text-5xl font-extrabold text-white">

          <CountUp
            end={value}
            duration={2}
          />

          <span className="ml-2 text-xl font-semibold text-slate-400">
            {unit}
          </span>

        </h2>

      </div>

      {/* Progress */}

      <div className="relative z-10 mt-8">

        <div className="mb-2 flex justify-between text-xs text-slate-400">

          <span>Today's Target</span>

          <span>80%</span>

        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-800">

          <div
            className="h-full rounded-full"
            style={{
              width: "80%",
              background: `linear-gradient(to right, ${color}, #ffffff55)`,
            }}
          ></div>

        </div>

      </div>

      {/* Footer */}

      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-800 pt-4">

        <span className="text-xs text-slate-500">
          Updated just now
        </span>

        <button className="text-sm font-semibold text-cyan-400 transition hover:text-cyan-300">
          Details →
        </button>

      </div>

    </div>
  );
};

export default ActivityCard;