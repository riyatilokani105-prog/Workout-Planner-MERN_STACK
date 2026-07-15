import {
  FaFire,
  FaTint,
  FaMoon,
  FaDumbbell,
} from "react-icons/fa";

import StatCard from "../cards/StatCard";

const stats = [
  {
    title: "Calories",
    value: "520",
    unit: "kcal",
    icon: <FaFire />,
    color: "#F97316",
    change: "+12%",
  },
  {
    title: "Water",
    value: "2.1",
    unit: "Litres",
    icon: <FaTint />,
    color: "#06B6D4",
    change: "+8%",
  },
  {
    title: "Sleep",
    value: "7.5",
    unit: "Hours",
    icon: <FaMoon />,
    color: "#8B5CF6",
    change: "+5%",
  },
  {
    title: "Workout",
    value: "45",
    unit: "Minutes",
    icon: <FaDumbbell />,
    color: "#22C55E",
    change: "+18%",
  },
];

const StatsGrid = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">

      {stats.map((item) => (
        <StatCard
          key={item.title}
          title={item.title}
          value={item.value}
          unit={item.unit}
          icon={item.icon}
          color={item.color}
          change={item.change}
        />
      ))}

    </section>
  );
};

export default StatsGrid;