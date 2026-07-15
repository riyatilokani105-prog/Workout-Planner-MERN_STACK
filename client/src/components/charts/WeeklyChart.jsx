import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  FaArrowTrendUp,
  FaFire,
} from "react-icons/fa6";

const data = [
  { day: "Mon", cal: 450 },
  { day: "Tue", cal: 520 },
  { day: "Wed", cal: 700 },
  { day: "Thu", cal: 610 },
  { day: "Fri", cal: 820 },
  { day: "Sat", cal: 730 },
  { day: "Sun", cal: 900 },
];

const WeeklyChart = () => {
  return (
    <div className="relative overflow-hidden rounded-[30px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 shadow-2xl">

      {/* Background Glow */}

      <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"></div>

      {/* Header */}

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">

        <div>

          <p className="text-cyan-400 uppercase tracking-[3px] text-sm font-semibold">
            Analytics
          </p>

          <h2 className="text-3xl font-bold mt-2 text-white">
            Weekly Progress
          </h2>

          <p className="text-slate-400 mt-2">
            Calories burned throughout the week.
          </p>

        </div>

        <div className="flex gap-4 mt-6 lg:mt-0">

          <div className="rounded-2xl bg-slate-800/50 border border-slate-700 px-5 py-4">

            <div className="flex items-center gap-3">

              <FaFire className="text-orange-400 text-xl" />

              <div>

                <p className="text-xs text-slate-400">
                  Total Calories
                </p>

                <h3 className="text-xl font-bold text-white">
                  4,730
                </h3>

              </div>

            </div>

          </div>

          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 px-5 py-4">

            <div className="flex items-center gap-3">

              <FaArrowTrendUp className="text-emerald-400" />

              <div>

                <p className="text-xs text-slate-400">
                  Weekly Growth
                </p>

                <h3 className="text-xl font-bold text-emerald-400">
                  +18%
                </h3>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Chart */}

      <div className="h-[320px]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <defs>

              <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">

                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.5} />

                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />

              </linearGradient>

            </defs>

            <CartesianGrid
              stroke="#1e293b"
              strokeDasharray="4 4"
            />

            <XAxis
              dataKey="day"
              tick={{ fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "16px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="cal"
              fill="url(#fill)"
            />

            <Line
              type="monotone"
              dataKey="cal"
              stroke="#22d3ee"
              strokeWidth={4}
              dot={{
                r: 5,
                fill: "#22d3ee",
                strokeWidth: 3,
                stroke: "#0f172a",
              }}
              activeDot={{
                r: 8,
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default WeeklyChart;