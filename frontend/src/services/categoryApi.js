import api from "./api";
export const getCategoriesApi = async () => (await api.get("/categories")).data;
export const createCategoryApi = async (payload) => (await api.post("/categories", payload)).data;
export const updateCategoryApi = async (id, payload) => (await api.put(`/categories/${id}`, payload)).data;
export const deleteCategoryApi = async (id) => (await api.delete(`/categories/${id}`)).data;
