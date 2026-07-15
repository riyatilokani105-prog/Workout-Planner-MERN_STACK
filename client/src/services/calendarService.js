import api from "../api/api";

// =======================
// Get all workout schedules
// =======================
export const getSchedules = async () => {
  const response = await api.get("/workoutSchedule");
  return response.data;
};

// =======================
// Get one schedule
// =======================
export const getScheduleById = async (id) => {
  const response = await api.get(`/workoutSchedule/${id}`);
  return response.data;
};

// =======================
// Add new workout schedule
// =======================
export const addSchedule = async (schedule) => {
  const response = await api.post("/workoutSchedule", schedule);
  return response.data;
};

// =======================
// Update schedule
// =======================
export const updateSchedule = async (id, schedule) => {
  const response = await api.put(`/workoutSchedule/${id}`, schedule);
  return response.data;
};

// =======================
// Delete schedule
// =======================
export const deleteSchedule = async (id) => {
  const response = await api.delete(`/workoutSchedule/${id}`);
  return response.data;
};