import API from "./axios";

export const addWater = async (data) => {
  const res = await API.post("/water", data);
  return res.data;
};

export const getTodayWater = async () => {
  const res = await API.get("/water/today");
  return res.data;
};

export const getWaterHistory = async () => {
  const res = await API.get("/water/history");
  return res.data;
};

export const deleteWater = async (id) => {
  const res = await API.delete(`/water/${id}`);
  return res.data;
};