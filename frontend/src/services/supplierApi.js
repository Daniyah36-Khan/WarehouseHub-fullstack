import api from "./api";
export const getSuppliersApi = async () => (await api.get("/suppliers")).data;
export const createSupplierApi = async (payload) => (await api.post("/suppliers", payload)).data;
export const updateSupplierApi = async (id, payload) => (await api.put(`/suppliers/${id}`, payload)).data;
export const deleteSupplierApi = async (id) => (await api.delete(`/suppliers/${id}`)).data;
