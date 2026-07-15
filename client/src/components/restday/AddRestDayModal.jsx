import { useState } from "react";
import "./AddRestDayModal.css";

export default function AddRestDayModal({ onClose, onSave }) {

  const [form, setForm] = useState({
    date: "",
    reason: "",
    reminder: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date) {
      alert("Please select a date");
      return;
    }

    onSave(form);
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <div className="modal-header">

          <h2>🛌 Schedule Rest Day</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Date</label>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Reason</label>

            <textarea
              name="reason"
              placeholder="Recovery, Travel, Injury..."
              rows="4"
              value={form.reason}
              onChange={handleChange}
            />

          </div>

          <div className="checkbox">

            <input
              type="checkbox"
              name="reminder"
              checked={form.reminder}
              onChange={handleChange}
            />

            <span>Enable Reminder</span>

          </div>

          <div className="modal-buttons">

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
              Save Rest Day
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}