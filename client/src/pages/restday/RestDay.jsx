import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { toast } from "react-hot-toast";

import {
  getRestDays,
  addRestDay,
  deleteRestDay,
} from "../../services/restDayService";

import CalendarView from "../../components/restday/CalendarView";
import RestDayCard from "../../components/restday/RestDayCard";
import AddRestDayModal from "../../components/restday/AddRestDayModal";

import "./RestDay.css";

export default function RestDay() {
  const [restDays, setRestDays] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadRestDays();
  }, []);

  const loadRestDays = async () => {
    try {
      const data = await getRestDays();
      setRestDays(data);
    } catch (err) {
      toast.error("Failed to load Rest Days");
    }
  };

  const handleAdd = async (formData) => {
    try {
      await addRestDay(formData);
      toast.success("Rest Day Added");
      setShowModal(false);
      loadRestDays();
    } catch {
      toast.error("Unable to Add");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteRestDay(id);
      toast.success("Deleted");
      loadRestDays();
    } catch {
      toast.error("Delete Failed");
    }
  };

  return (
    <div className="rest-page">
      <div className="rest-header">
        <div>
          <h1>🛌 Rest Day Planner</h1>
          <p>Plan your recovery days and stay consistent.</p>
        </div>

        <button
          className="add-btn"
          onClick={() => setShowModal(true)}
        >
          <FaPlus />
          Schedule Rest Day
        </button>
      </div>

      <div className="rest-grid">
        <CalendarView restDays={restDays} />

        <div className="rest-list">
          <h2>Upcoming Rest Days</h2>

          {restDays.length === 0 ? (
            <p>No Rest Days Planned</p>
          ) : (
            restDays.map((item) => (
              <RestDayCard
                key={item._id}
                restDay={item}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>

      {showModal && (
        <AddRestDayModal
          onClose={() => setShowModal(false)}
          onSave={handleAdd}
        />
      )}
    </div>
  );
}

