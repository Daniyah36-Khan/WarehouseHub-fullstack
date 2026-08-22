import api from "./api";
export const getStockLogsApi = async () => (await api.get("/stock-logs")).data;
export const stockInApi = async (payload) => (await api.post("/stock-in", payload)).data;
export const stockOutApi = async (payload) => (await api.post("/stock-out", payload)).data;
