import axios from "axios";
import { getItem, KEYS } from "../utils/storage";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Attach the saved token (if any) to every outgoing request
api.interceptors.request.use((config) => {
  const session = getItem(KEYS.SESSION, null);
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

export default api;
