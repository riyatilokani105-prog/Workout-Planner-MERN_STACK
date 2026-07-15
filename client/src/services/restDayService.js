import api from "../api/axios";

// Get all rest days
export const getRestDays = async () => {
  const { data } = await api.get("/restday");
  return data;
};

// Add new rest day
export const addRestDay = async (restData) => {
  const { data } = await api.post("/restday", restData);
  return data;
};

// Delete rest day
export const deleteRestDay = async (id) => {
  const { data } = await api.delete(`/restday/${id}`);
  return data;
};