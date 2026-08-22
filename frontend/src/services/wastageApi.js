import api from "./api";
export const getWastageApi = async () => (await api.get("/wastage")).data;
export const createWastageApi = async (payload) => (await api.post("/wastage", payload)).data;
export const deleteWastageApi = async (id) => (await api.delete(`/wastage/${id}`)).data;
