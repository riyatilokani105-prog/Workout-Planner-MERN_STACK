import api from "../api/api";

export const getProfile = async () => {
  const { data } = await api.get("/auth/profile");
  return data;
};

export const updateProfile = async (profile) => {
  const { data } = await api.put("/auth/profile", profile);
  return data;
};