import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./CalendarView.css";

export default function CalendarView({ restDays }) {
  const restDates = restDays.map((item) =>
    new Date(item.date).toDateString()
  );

  return (
    <div className="calendar-card">

      <h2>📅 Recovery Calendar</h2>

      <Calendar
        tileClassName={({ date }) => {
          return restDates.includes(date.toDateString())
            ? "rest-day"
            : "";
        }}
      />

      <div className="calendar-info">

        <span className="dot"></span>

        <p>Scheduled Rest Day</p>

      </div>

    </div>
  );
}