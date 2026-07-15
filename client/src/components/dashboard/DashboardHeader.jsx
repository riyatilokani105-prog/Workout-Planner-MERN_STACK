import { motion } from "framer-motion";

const DashboardHeader = () => {

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";

  return (

    <motion.div

      initial={{ opacity: 0, y: -20 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.5 }}

      className="bg-gradient-to-r from-cyan-500 to-blue-700 rounded-3xl p-8 mb-8 shadow-xl"

    >

      <h1 className="text-4xl font-bold text-white">

        {greeting} 👋

      </h1>

      <p className="text-cyan-100 mt-2 text-lg">

        Stay consistent. Your strongest competition is yesterday.

      </p>

    </motion.div>

  );

};

export default DashboardHeader;