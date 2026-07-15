import { motion } from "framer-motion";

const StatCard = ({ title, value, icon, color }) => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="rounded-2xl p-6 shadow-xl bg-slate-900 border border-slate-800"
    >
      <div className="flex justify-between items-center">

        <div>
          <p className="text-slate-400 text-sm">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div
          className={`w-14 h-14 rounded-full flex justify-center items-center text-2xl ${color}`}
        >
          {icon}
        </div>

      </div>
    </motion.div>
  );
};

export default StatCard;