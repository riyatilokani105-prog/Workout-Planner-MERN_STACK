import { Link } from "react-router-dom";
import {
  FaDumbbell,
  FaAppleAlt,
  FaTint,
  FaMoon,
  FaBullseye,
  FaChartLine,
} from "react-icons/fa";

const Home = () => {
  const features = [
    {
      icon: <FaDumbbell size={35} />,
      title: "Workout Planner",
      desc: "Create and manage personalized workout routines.",
    },
    {
      icon: <FaAppleAlt size={35} />,
      title: "Diet Plans",
      desc: "Healthy meal planning based on your fitness goals.",
    },
    {
      icon: <FaTint size={35} />,
      title: "Water Tracker",
      desc: "Track daily water intake and stay hydrated.",
    },
    {
      icon: <FaMoon size={35} />,
      title: "Sleep Monitor",
      desc: "Improve recovery with sleep tracking.",
    },
    {
      icon: <FaBullseye size={35} />,
      title: "Goal Tracking",
      desc: "Stay motivated and reach your fitness goals.",
    },
    {
      icon: <FaChartLine size={35} />,
      title: "Reports",
      desc: "Visual reports for your complete fitness journey.",
    },
  ];

  return (
  <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white">

    {/* Background Effects */}

    <div className="fixed inset-0 -z-10">

      <div className="absolute top-0 left-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[120px]"></div>

      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[120px]"></div>

      <div className="absolute left-1/2 top-1/3 h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-[100px]"></div>

    </div>

    {/* NAVBAR */}

    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800">

      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-2xl shadow-xl">

            💪

          </div>

          <div>

            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">

              FitPlanner

            </h1>

            <p className="text-xs text-slate-400 tracking-widest uppercase">

              Fitness Tracker

            </p>

          </div>

        </div>

        <div className="hidden lg:flex items-center gap-10 text-slate-300">

          <a href="#features" className="hover:text-cyan-400 transition">
            Features
          </a>

          <a href="#stats" className="hover:text-cyan-400 transition">
            Stats
          </a>

          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>

        </div>

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="rounded-xl border border-slate-700 px-6 py-3 hover:border-cyan-400 hover:text-cyan-400 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold shadow-lg hover:scale-105 transition"
          >
            Get Started
          </Link>

        </div>

      </div>

    </nav>

    {/* HERO */}

    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <div>

          <div className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-cyan-300 font-semibold">

            🔥 #1 Personal Fitness Dashboard

          </div>

          <h1 className="mt-8 text-6xl lg:text-7xl font-black leading-tight">

            Train

            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">

              {" "}Smarter

            </span>

            <br />

            Live

            <span className="text-cyan-400">

              {" "}Healthier

            </span>

          </h1>

          <p className="mt-8 max-w-xl text-xl leading-9 text-slate-400">

            Track workouts, calories, nutrition, hydration,
            sleep, and goals with one premium fitness platform
            designed to keep you motivated every single day.

          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              to="/register"
              className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-bold shadow-xl hover:-translate-y-1 transition"
            >
              🚀 Start Free
            </Link>

            <Link
              to="/login"
              className="rounded-2xl border border-slate-700 px-8 py-4 hover:border-cyan-400 hover:bg-slate-900 transition"
            >
              Login
            </Link>

          </div>

          {/* Mini Stats */}

          <div className="mt-16 grid grid-cols-3 gap-6">

            <div>

              <h2 className="text-4xl font-bold text-cyan-400">
                100K+
              </h2>

              <p className="text-slate-500">
                Active Users
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-bold text-cyan-400">
                500+
              </h2>

              <p className="text-slate-500">
                Workouts
              </p>

            </div>

            <div>

              <h2 className="text-4xl font-bold text-cyan-400">
                98%
              </h2>

              <p className="text-slate-500">
                Success Rate
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT */}

<div className="flex items-center justify-center">

  <div className="relative w-full max-w-[420px]">

    <img
      src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900"
      alt="Fitness"
      className="w-full h-[500px] object-cover rounded-[32px] border border-slate-700 shadow-2xl"
    />

    {/* Calories Card */}

    <div className="absolute top-5 left-5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700 px-5 py-4">

      <p className="text-xs text-slate-400">
        Calories
      </p>

      <h3 className="text-3xl font-bold">
        2450
      </h3>

    </div>

    {/* Progress Card */}

    <div className="absolute bottom-5 right-5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700 px-5 py-4">

      <p className="text-xs text-slate-400">
        Progress
      </p>

      <h3 className="text-3xl font-bold text-cyan-400">
        +24%
      </h3>

    </div>

  </div>

</div>
</div>
    </section>

      {/* ====================== STATS ====================== */}

<section
  id="stats"
  className="max-w-7xl mx-auto px-8 py-20"
>

  <div className="text-center">

    <span className="text-cyan-400 uppercase tracking-[4px] font-semibold">
      Performance
    </span>

    <h2 className="text-5xl font-extrabold mt-4">
      Trusted by Fitness Enthusiasts
    </h2>

    <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
      Join thousands of people achieving healthier lifestyles using
      FitPlanner's complete fitness ecosystem.
    </p>

  </div>

  <div className="grid md:grid-cols-4 gap-8 mt-16">

    {[
      {
        value: "100K+",
        title: "Users",
      },
      {
        value: "500+",
        title: "Exercises",
      },
      {
        value: "50+",
        title: "Meal Plans",
      },
      {
        value: "24/7",
        title: "Progress Tracking",
      },
    ].map((item, index) => (

      <div
        key={index}
        className="group rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl p-8 hover:border-cyan-500/40 hover:-translate-y-2 transition duration-300"
      >

        <h3 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          {item.value}
        </h3>

        <p className="mt-4 text-slate-400 text-lg">
          {item.title}
        </p>

      </div>

    ))}

  </div>

</section>

{/* ====================== FEATURES ====================== */}

<section
  id="features"
  className="max-w-7xl mx-auto px-8 py-24"
>

  <div className="text-center">

    <span className="uppercase tracking-[4px] text-cyan-400 font-semibold">
      Features
    </span>

    <h2 className="text-5xl font-extrabold mt-4">
      Everything You Need
    </h2>

    <p className="text-slate-400 mt-5 max-w-3xl mx-auto text-lg">
      From workouts to nutrition and recovery,
      FitPlanner helps you build healthy habits with
      intelligent tracking and insightful analytics.
    </p>

  </div>

  <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

    {features.map((item, index) => (

      <div
        key={index}
        className="group relative overflow-hidden rounded-[28px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 transition-all duration-300 hover:-translate-y-3 hover:border-cyan-500/40 hover:shadow-[0_25px_60px_rgba(6,182,212,0.12)]"
      >

        {/* Glow */}

        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl group-hover:bg-cyan-500/20 transition"></div>

        <div className="relative z-10">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg group-hover:scale-110 transition">

            {item.icon}

          </div>

          <h3 className="mt-8 text-2xl font-bold">
            {item.title}
          </h3>

          <p className="mt-4 leading-8 text-slate-400">
            {item.desc}
          </p>

          <button className="mt-8 text-cyan-400 font-semibold group-hover:translate-x-2 transition">
            Learn More →
          </button>

        </div>

      </div>

    ))}

  </div>

</section>

{/* ====================== WHY CHOOSE US ====================== */}

<section
  id="about"
  className="max-w-7xl mx-auto px-8 py-24"
>

  <div className="grid lg:grid-cols-2 gap-16 items-center">

    <div>

      <img
        src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900"
        alt="Fitness"
        className="rounded-[36px] shadow-2xl"
      />

    </div>

    <div>

      <span className="uppercase tracking-[4px] text-cyan-400 font-semibold">
        Why FitPlanner
      </span>

      <h2 className="text-5xl font-extrabold mt-5">
        Your Complete
        <br />
        Fitness Companion
      </h2>

      <p className="mt-8 text-slate-400 leading-8 text-lg">
        Manage workouts, meals, hydration, sleep, and goals in one
        beautifully designed dashboard. Stay motivated with visual
        progress reports and daily insights.
      </p>

      <div className="space-y-6 mt-10">

        {[
          "✔ Personalized workout plans",
          "✔ Nutrition & calorie tracking",
          "✔ Water & sleep monitoring",
          "✔ Smart progress analytics",
        ].map((item) => (

          <div
            key={item}
            className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
          >

            <div className="h-3 w-3 rounded-full bg-cyan-400"></div>

            <span className="text-lg">
              {item}
            </span>

          </div>

        ))}

      </div>

    </div>

  </div>

</section>

{/* ====================== TESTIMONIALS ====================== */}

<section className="max-w-7xl mx-auto px-8 py-24">

  <div className="text-center">

    <span className="uppercase tracking-[4px] text-cyan-400">
      Testimonials
    </span>

    <h2 className="text-5xl font-bold mt-4">
      Loved by Thousands
    </h2>

  </div>

  <div className="grid md:grid-cols-3 gap-8 mt-20">

    {[
      {
        name: "Sarah",
        role: "Fitness Coach",
      },
      {
        name: "James",
        role: "Athlete",
      },
      {
        name: "Emily",
        role: "Gym Member",
      },
    ].map((user, index) => (

      <div
        key={index}
        className="rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl p-8"
      >

        <div className="text-yellow-400 text-xl">
          ⭐⭐⭐⭐⭐
        </div>

        <p className="mt-6 text-slate-300 leading-8 italic">
          "FitPlanner completely transformed my fitness routine.
          Everything I need is available in one place with an
          intuitive and modern interface."
        </p>

        <div className="mt-8 flex items-center gap-4">

          <img
            src={`https://i.pravatar.cc/100?img=${index + 10}`}
            alt={user.name}
            className="h-14 w-14 rounded-full"
          />

          <div>

            <h4 className="font-bold">
              {user.name}
            </h4>

            <p className="text-slate-400 text-sm">
              {user.role}
            </p>

          </div>

        </div>

      </div>

    ))}

  </div>

</section>

      {/* ====================== DOWNLOAD APP ====================== */}

<section className="max-w-7xl mx-auto px-8 py-24">

  <div className="relative overflow-hidden rounded-[36px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-12">

    {/* Glow */}

    <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]"></div>

    <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]"></div>

    <div className="relative grid lg:grid-cols-2 gap-12 items-center">

      <div>

        <span className="uppercase tracking-[4px] text-cyan-400 font-semibold">
          Mobile Experience
        </span>

        <h2 className="mt-5 text-5xl font-black leading-tight">
          Your Fitness
          <br />
          Anywhere,
          <span className="text-cyan-400"> Anytime</span>
        </h2>

        <p className="mt-8 text-lg leading-8 text-slate-400 max-w-xl">
          Stay connected with your workout plans, meal schedules,
          hydration tracking, sleep reports, and progress analytics
          directly from your mobile device.
        </p>

        <div className="mt-10 flex flex-wrap gap-5">

          <button className="rounded-2xl bg-white px-7 py-4 font-bold text-black hover:scale-105 transition">
            📱 App Store
          </button>

          <button className="rounded-2xl border border-slate-700 px-7 py-4 hover:border-cyan-400 transition">
            ▶ Google Play
          </button>

        </div>

      </div>

      <div className="flex justify-center">

        <div className="relative flex items-center justify-center">

  <div className="relative w-full max-w-[420px]">

    <img
      src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900"
      alt="Fitness"
      className="w-full h-[520px] object-cover rounded-[32px] border border-slate-700 shadow-[0_30px_80px_rgba(0,0,0,.45)]"
    />

    {/* Top Card */}

    <div className="absolute top-6 left-6 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-700 px-5 py-4 shadow-xl">

      <p className="text-xs text-slate-400">
        Calories Burned
      </p>

      <h3 className="text-3xl font-bold text-white">
        2,450
      </h3>

    </div>

    {/* Bottom Card */}

    <div className="absolute bottom-6 right-6 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-700 px-5 py-4 shadow-xl">

      <p className="text-xs text-slate-400">
        Weekly Progress
      </p>

      <h3 className="text-3xl font-bold text-cyan-400">
        +24%
      </h3>

    </div>

  </div>

</div>

      </div>

    </div>

  </div>

</section>

{/* ====================== CTA ====================== */}

<section className="px-8 py-24">

  <div className="max-w-6xl mx-auto rounded-[36px] bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 p-16 text-center shadow-[0_30px_80px_rgba(6,182,212,.25)]">

    <span className="uppercase tracking-[4px] text-cyan-100">
      Join Today
    </span>

    <h2 className="mt-5 text-5xl font-black">
      Ready To Transform
      <br />
      Your Lifestyle?
    </h2>

    <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-cyan-100">
      Join thousands of members already achieving their fitness
      goals with personalized workouts, smart nutrition tracking,
      progress analytics, and daily motivation.
    </p>

    <div className="mt-12 flex flex-wrap justify-center gap-5">

      <Link
        to="/register"
        className="rounded-2xl bg-white px-10 py-5 font-bold text-slate-900 hover:scale-105 transition"
      >
        Create Free Account
      </Link>

      <Link
        to="/login"
        className="rounded-2xl border border-white px-10 py-5 font-bold hover:bg-white hover:text-slate-900 transition"
      >
        Login
      </Link>

    </div>

  </div>

</section>

{/* ====================== FOOTER ====================== */}

<footer className="border-t border-slate-800">

  <div className="max-w-7xl mx-auto px-8 py-16">

    <div className="grid lg:grid-cols-4 gap-10">

      <div>

        <h2 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          FitPlanner
        </h2>

        <p className="mt-6 leading-7 text-slate-400">
          The complete fitness management platform designed
          to help you build healthier habits every day.
        </p>

      </div>

      <div>

        <h3 className="font-bold text-xl">
          Product
        </h3>

        <ul className="space-y-4 mt-6 text-slate-400">

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Dashboard
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Workout Planner
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Nutrition
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Reports
          </li>

        </ul>

      </div>

      <div>

        <h3 className="font-bold text-xl">
          Company
        </h3>

        <ul className="space-y-4 mt-6 text-slate-400">

          <li className="hover:text-cyan-400 cursor-pointer transition">
            About
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Careers
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Blog
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Contact
          </li>

        </ul>

      </div>

      <div>

        <h3 className="font-bold text-xl">
          Newsletter
        </h3>

        <p className="mt-6 text-slate-400">
          Get weekly fitness tips and exclusive updates.
        </p>

        <div className="mt-8 flex overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
          <input
  type="email"
  placeholder="Enter your email"
  className="flex-1 bg-transparent px-5 py-4 outline-none placeholder:text-slate-500"
/>

          <button className="rounded-r-2xl bg-cyan-500 px-6 font-semibold hover:bg-cyan-600 transition">
            Join
          </button>

        </div>

      </div>

    </div>

    <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

      <p className="text-slate-500">
        © 2026 FitPlanner. All Rights Reserved.
      </p>

      <div className="flex gap-8 text-slate-400">

        <span className="hover:text-cyan-400 cursor-pointer transition">
          Privacy
        </span>

        <span className="hover:text-cyan-400 cursor-pointer transition">
          Terms
        </span>

        <span className="hover:text-cyan-400 cursor-pointer transition">
          Support
        </span>

      </div>

    </div>

  </div>

</footer>

</div>
);
};

export default Home;