import WorkoutHeader from "../../components/workouts/WorkoutHeader";
import WorkoutStats from "../../components/workouts/WorkoutStats";
import WorkoutFilter from "../../components/workouts/WorkoutFilter";
import WorkoutGrid from "../../components/workouts/WorkoutGrid";

const Workouts = () => {
  return (
    <div className="space-y-8">

      <WorkoutHeader />

      <WorkoutStats />

      <WorkoutFilter />

      <WorkoutGrid />

    </div>
  );
};

export default Workouts;