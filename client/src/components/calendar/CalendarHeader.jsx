import { FaPlus } from "react-icons/fa";
import "./CalendarHeader.css";

export default function CalendarHeader({ openModal }) {
  const today = new Date();

  return (
    <div className="calendar-header">

      <div>

        <h1>🏋️ Workout Calendar</h1>

        <p>
          {today.toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>

      </div>

      <button
        className="schedule-btn"
        onClick={openModal}
      >
        <FaPlus />
        Schedule Workout
      </button>

    </div>
  );
}