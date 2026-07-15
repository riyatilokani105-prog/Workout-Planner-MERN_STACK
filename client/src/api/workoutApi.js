import API from "./axios";

export const getWorkouts = async () => {
  const res = await API.get("/workouts");
  return res.data;
};

export const addWorkout = async (data) => {
  const res = await API.post("/workouts", data);
  return res.data;
};

export const updateWorkout = async (id, data) => {
  const res = await API.put(`/workouts/${id}`, data);
  return res.data;
};

export const deleteWorkout = async (id) => {
  const res = await API.delete(`/workouts/${id}`);
  return res.data;
};