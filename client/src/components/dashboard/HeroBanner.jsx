import {
  FaPlay,
  FaDumbbell,
  FaClock,
  FaFire,
} from "react-icons/fa";

const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-cyan-600 via-blue-700 to-indigo-900 shadow-2xl border border-cyan-500/20">

      {/* Background Effects */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl"></div>

      <div className="absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl"></div>

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center p-8 lg:p-10">

        {/* LEFT SIDE */}

        <div className="flex flex-col justify-center">

          <span className="inline-flex w-fit items-center rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2 text-sm font-semibold text-cyan-100">
            🔥 Today's Workout
          </span>

          <h1 className="mt-6 text-4xl lg:text-5xl font-extrabold leading-tight text-white">
            Upper Body
            <br />
            Strength Training
          </h1>

          <p className="mt-5 max-w-xl text-cyan-100 leading-7">
            Build strength, increase endurance, and improve performance with
            today's personalized upper-body workout routine.
          </p>

          {/* Stats */}

          <div className="mt-8 grid grid-cols-3 gap-4 max-w-xl">

            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-4">

              <div className="flex items-center gap-3">

                <FaDumbbell className="text-cyan-300 text-xl" />

                <div>

                  <h3 className="text-2xl font-bold text-white">5</h3>

                  <p className="text-sm text-cyan-100">
                    Exercises
                  </p>

                </div>

              </div>

            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-4">

              <div className="flex items-center gap-3">

                <FaClock className="text-cyan-300 text-xl" />

                <div>

                  <h3 className="text-2xl font-bold text-white">45</h3>

                  <p className="text-sm text-cyan-100">
                    Minutes
                  </p>

                </div>

              </div>

            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-4">

              <div className="flex items-center gap-3">

                <FaFire className="text-orange-300 text-xl" />

                <div>

                  <h3 className="text-2xl font-bold text-white">520</h3>

                  <p className="text-sm text-cyan-100">
                    Calories
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Button */}

          <button className="mt-8 flex w-fit items-center gap-3 rounded-2xl bg-white px-8 py-4 font-semibold text-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

            <FaPlay />

            Start Workout

          </button>

        </div>

        {/* RIGHT SIDE */}

        <div className="relative flex justify-center lg:justify-end">

          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900"
            alt="Workout"
            className="w-full max-w-[340px] h-[360px] rounded-3xl object-cover shadow-2xl"
          />

          {/* Floating Card */}

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 w-[230px] rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-slate-700 p-5 shadow-2xl">

            <p className="text-sm text-slate-400">
              Weekly Progress
            </p>

            <h3 className="mt-2 text-4xl font-bold text-white">
              78%
            </h3>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700">

              <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"></div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default HeroBanner;