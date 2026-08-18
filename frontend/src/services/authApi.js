import api from "./api";

export async function loginApi({ email, password }) {
  const res = await api.post("/login", { email, password });
  return res.data; // { succeeded, message, user: { id, name, email, userType, token } }
}

export async function signupApi({ name, email, password }) {
  const res = await api.post("/register", { name, email, password });
  return res.data;
}

export async function logoutApi() {
  const res = await api.post("/logout");
  return res.data;
}
