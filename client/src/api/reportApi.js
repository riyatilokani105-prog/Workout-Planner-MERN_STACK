import API from "./axios";

export const getDailyReport = async () => {
  const res = await API.get("/reports/daily");
  return res.data;
};

export const getWeeklyReport = async () => {
  const res = await API.get("/reports/weekly");
  return res.data;
};

export const getMonthlyReport = async () => {
  const res = await API.get("/reports/monthly");
  return res.data;
};