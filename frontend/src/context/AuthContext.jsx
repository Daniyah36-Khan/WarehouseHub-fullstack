import { createContext, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login as loginThunk, signup as signupThunk, logout as logoutThunk } from "../redux/users/userActions";

const AuthContext = createContext(null);

// Auth now flows through Redux: UI -> dispatch(thunk) -> Axios API -> backend
// -> userSlice extraReducers -> Redux state -> useSelector() -> UI.
export function AuthProvider({ children }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.users.user);

  async function login({ email, password }) {
    const res = await dispatch(loginThunk({ email, password }));
    if (loginThunk.fulfilled.match(res)) return { ok: true };
    return { ok: false, error: res.payload || "Invalid email or password." };
  }

  async function signup({ name, email, password }) {
    const res = await dispatch(signupThunk({ name, email, password }));
    if (signupThunk.fulfilled.match(res)) return { ok: true };
    return { ok: false, error: res.payload || "Signup failed." };
  }

  async function logout() {
    await dispatch(logoutThunk());
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
