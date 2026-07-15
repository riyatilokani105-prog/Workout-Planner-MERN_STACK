import "./TodayWorkout.css";

export default function TodayWorkout() {
  return (
    <div className="today-card">
      <h2>Today's Workout</h2>

      <div className="today-content">
        <h3>No Workout Scheduled</h3>

        <p>
          Schedule today's workout from the calendar.
        </p>
      </div>
    </div>
  );
}