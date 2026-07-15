import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import ReportCard from "../../components/cards/ReportCard";

import {
  getDailyReport,
  getWeeklyReport,
  getMonthlyReport,
} from "../../api/reportApi";

const Reports = () => {

  const [daily, setDaily] = useState({});
  const [weekly, setWeekly] = useState({});
  const [monthly, setMonthly] = useState({});

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {

    try {

      const dailyData = await getDailyReport();
      const weeklyData = await getWeeklyReport();
      const monthlyData = await getMonthlyReport();

      console.log(dailyData);
      console.log(weeklyData);
      console.log(monthlyData);

      setDaily(dailyData.data || dailyData);
      setWeekly(weeklyData.data || weeklyData);
      setMonthly(monthlyData.data || monthlyData);

    } catch {

      toast.error("Unable to load reports");

    }

  };

  return (

    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Reports Dashboard
      </h1>

      <h2 className="text-2xl mb-4">
        Daily Report
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <ReportCard
          title="Workouts"
          value={daily.totalWorkouts || 0}
          color="bg-cyan-600"
        />

        <ReportCard
          title="Calories"
          value={daily.totalCalories || 0}
          color="bg-orange-600"
        />

        <ReportCard
          title="Water (ml)"
          value={daily.totalWater || 0}
          color="bg-blue-600"
        />

        <ReportCard
          title="Sleep (hrs)"
          value={daily.totalSleep || 0}
          color="bg-indigo-600"
        />

      </div>

      <h2 className="text-2xl mt-10 mb-4">
        Weekly Report
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <ReportCard
          title="Workouts"
          value={weekly.totalWorkouts || 0}
          color="bg-green-600"
        />

        <ReportCard
          title="Calories"
          value={weekly.totalCalories || 0}
          color="bg-red-600"
        />

        <ReportCard
          title="Water"
          value={weekly.totalWater || 0}
          color="bg-sky-600"
        />

        <ReportCard
          title="Sleep"
          value={weekly.totalSleep || 0}
          color="bg-purple-600"
        />

      </div>

      <h2 className="text-2xl mt-10 mb-4">
        Monthly Report
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <ReportCard
          title="Workouts"
          value={monthly.totalWorkouts || 0}
          color="bg-emerald-600"
        />

        <ReportCard
          title="Calories"
          value={monthly.totalCalories || 0}
          color="bg-pink-600"
        />

        <ReportCard
          title="Water"
          value={monthly.totalWater || 0}
          color="bg-blue-700"
        />

        <ReportCard
          title="Sleep"
          value={monthly.totalSleep || 0}
          color="bg-violet-700"
        />

      </div>

    </div>

  );
};

export default Reports;