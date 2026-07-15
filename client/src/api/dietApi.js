import API from "./axios";

export const getDiets = async () => {
  const res = await API.get("/diets");
  return res.data;
};

export const createDiet = async (diet) => {
  const res = await API.post("/diets", diet);
  return res.data;
};

export const updateDiet = async (id, diet) => {
  const res = await API.put(`/diets/${id}`, diet);
  return res.data;
};

export const deleteDiet = async (id) => {
  const res = await API.delete(`/diets/${id}`);
  return res.data;
};