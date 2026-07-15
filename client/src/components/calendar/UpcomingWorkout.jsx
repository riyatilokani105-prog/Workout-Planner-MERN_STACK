import WorkoutEvent from "./WorkoutEvent";
import "./UpcomingWorkout.css";

export default function UpcomingWorkout({
  workouts = [],
  onDelete,
}) {
  return (
    <div className="upcoming-card">
      <h2>Upcoming Workouts</h2>

      {workouts.length === 0 ? (
        <p>No workouts scheduled.</p>
      ) : (
        workouts.map((workout) => (
          <WorkoutEvent
            key={workout._id}
            workout={workout}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}