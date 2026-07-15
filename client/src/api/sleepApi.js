import API from "./axios";

export const addSleep = async (data) => {
  const res = await API.post("/sleep", data);
  return res.data;
};

export const getSleep = async () => {
  const res = await API.get("/sleep");
  return res.data;
};

export const getSleepSummary = async () => {
  const res = await API.get("/sleep/summary");
  return res.data;
};

export const deleteSleep = async (id) => {
  const res = await API.delete(`/sleep/${id}`);
  return res.data;
};