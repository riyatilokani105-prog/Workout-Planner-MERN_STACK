import "./WorkoutEvent.css";

export default function WorkoutEvent({ workout, onDelete }) {
  return (
    <div className="event-card">
      <h3>{workout.exercise}</h3>

      <p>{workout.muscleGroup}</p>

      <button onClick={() => onDelete(workout._id)}>
        Delete
      </button>
    </div>
  );
}