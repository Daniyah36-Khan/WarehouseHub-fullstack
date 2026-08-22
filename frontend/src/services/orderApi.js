import api from "./api";
export const getOrdersApi = async () => (await api.get("/orders")).data;
export const createOrderApi = async (payload) => (await api.post("/orders", payload)).data;
export const updateOrderStatusApi = async (id, status) => (await api.put(`/orders/${id}`, { status })).data;
export const deleteOrderApi = async (id) => (await api.delete(`/orders/${id}`)).data;
