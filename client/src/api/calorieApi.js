import API from "./axios";

export const addFood = async (food) => {
  const res = await API.post("/calories", food);
  return res.data;
};

export const getTodayCalories = async () => {
  const res = await API.get("/calories/today");
  return res.data;
};

export const getCaloriesHistory = async () => {
  const res = await API.get("/calories/history");
  return res.data;
};

export const deleteFood = async (id) => {
  const res = await API.delete(`/calories/${id}`);
  return res.data;
};