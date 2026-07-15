import { FaFire, FaClock, FaRunning } from "react-icons/fa";

const WorkoutStats = () => {
  const stats = [
    {
      title: "Calories",
      value: "520",
      icon: <FaFire />,
      color: "bg-orange-500",
    },
    {
      title: "Duration",
      value: "60 min",
      icon: <FaClock />,
      color: "bg-cyan-500",
    },
    {
      title: "Exercises",
      value: "12",
      icon: <FaRunning />,
      color: "bg-green-500",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 mt-8">
      {stats.map((item) => (
        <div
          key={item.title}
          className="bg-slate-900 rounded-3xl p-6 hover:scale-105 transition"
        >
          <div
            className={`${item.color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}
          >
            {item.icon}
          </div>

          <h2 className="mt-5 text-slate-400">
            {item.title}
          </h2>

          <h1 className="text-4xl font-bold">
            {item.value}
          </h1>
        </div>
      ))}
    </div>
  );
};

export default WorkoutStats;