import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import "./ScheduleWorkoutModal.css";

export default function ScheduleWorkoutModal({
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState({
    exercise: "",
    category: "Strength",
    muscleGroup: "",
    duration: "",
    calories: "",
    date: "",
    time: "",
    notes: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.exercise ||
      !formData.date ||
      !formData.time
    ) {
      alert("Please fill all required fields");
      return;
    }

    onSave(formData);
  };

  return (
    <div className="modal-overlay">

      <div className="modal-container">

        <div className="modal-header">

          <h2>Schedule Workout</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            <FaTimes />
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="input-group">
              <label>Exercise *</label>
              <input
                type="text"
                name="exercise"
                placeholder="Chest Workout"
                value={formData.exercise}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Category</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Strength</option>
                <option>Cardio</option>
                <option>Yoga</option>
                <option>HIIT</option>
                <option>CrossFit</option>
              </select>
            </div>

            <div className="input-group">
              <label>Muscle Group</label>

              <select
                name="muscleGroup"
                value={formData.muscleGroup}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Chest</option>
                <option>Back</option>
                <option>Legs</option>
                <option>Shoulders</option>
                <option>Biceps</option>
                <option>Triceps</option>
                <option>Core</option>
                <option>Full Body</option>
              </select>
            </div>

            <div className="input-group">
              <label>Duration (minutes)</label>

              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Calories</label>

              <input
                type="number"
                name="calories"
                value={formData.calories}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Date *</label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Time *</label>

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Pending</option>
                <option>Completed</option>
                <option>Missed</option>
              </select>
            </div>

          </div>

          <div className="input-group">

            <label>Notes</label>

            <textarea
              rows="4"
              name="notes"
              placeholder="Workout Notes..."
              value={formData.notes}
              onChange={handleChange}
            />

          </div>

          <div className="modal-footer">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              Save Workout
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}