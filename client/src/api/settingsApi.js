import API from "./axios";

export const updateSettings = async (data) => {
  const res = await API.put("/settings", data);
  return res.data;
};