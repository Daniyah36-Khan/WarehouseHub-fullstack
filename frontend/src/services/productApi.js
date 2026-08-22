import api from "./api";

export const getProductsApi = async () => {
  const res = await api.get("/products");
  return res.data;
};

export const createProductApi = async (payload) => {
  const res = await api.post("/products", payload);
  return res.data;
};

export const updateProductApi = async (id, payload) => {
  const res = await api.put(`/products/${id}`, payload);
  return res.data;
};

export const deleteProductApi = async (id) => {
  const res = await api.delete(`/products/${id}`);
  return res.data;
};
