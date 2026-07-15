const StatCard = ({
  title,
  value,
  unit,
  icon,
  color,
  change = "+12%",
}) => {
  return (
    <div className="group relative overflow-hidden rounded-[28px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-cyan-500/10">

      {/* Background Glow */}
      <div
        className="absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: color }}
      ></div>

      {/* Top */}
      <div className="relative z-10 flex items-center justify-between">

        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}CC)`,
          }}
        >
          {icon}
        </div>

        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
          {change}
        </span>

      </div>

      {/* Content */}
      <div className="relative z-10 mt-8">

        <p className="text-sm font-medium uppercase tracking-wider text-slate-400">
          {title}
        </p>

        <div className="mt-3 flex items-end gap-2">

          <h2 className="text-5xl font-extrabold tracking-tight text-white">
            {value}
          </h2>

          <span className="mb-2 text-sm text-slate-400">
            {unit}
          </span>

        </div>

      </div>

      {/* Progress */}
      <div className="relative z-10 mt-8">

        <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
          <span>Today's Progress</span>
          <span>82%</span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-800">

          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: "82%",
              background: `linear-gradient(90deg, ${color}, #ffffff55)`,
            }}
          ></div>

        </div>

      </div>

      {/* Footer */}
      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-800 pt-4">

        <span className="text-xs text-slate-500">
          Updated just now
        </span>

        <button className="text-xs font-semibold text-cyan-400 transition hover:text-cyan-300">
          View Details →
        </button>

      </div>

    </div>
  );
};

export default StatCard;