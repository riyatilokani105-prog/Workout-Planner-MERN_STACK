import HeroBanner from "../../components/dashboard/HeroBanner";
import StatsGrid from "../../components/dashboard/StatsGrid";
import WeeklyChart from "../../components/charts/WeeklyChart";
import GoalCard from "../../components/dashboard/GoalCard";
import ActivityCard from "../../components/dashboard/ActivityCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getDashboard } from "../../redux/dashboardSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(getDashboard());
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8">

      <HeroBanner />

      <StatsGrid />

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        <div className="xl:col-span-2">

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-lg shadow-2xl p-6">

            <WeeklyChart />

          </div>

        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-lg shadow-2xl p-6">

          <GoalCard />

        </div>

      </section>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-lg shadow-2xl p-6">

        <ActivityCard />

      </div>

    </div>
  );
};

export default Dashboard;