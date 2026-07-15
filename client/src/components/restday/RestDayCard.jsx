import { FaTrash, FaCalendarAlt } from "react-icons/fa";
import "./RestDayCard.css";

export default function RestDayCard({ restDay, onDelete }) {
  const date = new Date(restDay.date);

  return (
    <div className="rest-card">

      <div className="rest-card-top">

        <div>

          <h3>
            <FaCalendarAlt />
            {date.toDateString()}
          </h3>

          <p>{restDay.reason}</p>

        </div>

        <button
          className="delete-btn"
          onClick={() => onDelete(restDay._id)}
        >
          <FaTrash />
        </button>

      </div>

    </div>
  );
}