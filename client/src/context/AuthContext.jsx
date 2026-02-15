import { createContext, useEffect, useMemo, useState } from "react";
import api from "../utils/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("physiotrack_token") || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const persistSession = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("physiotrack_token", nextToken);
    localStorage.setItem("physiotrack_user", JSON.stringify(nextUser));
  };

  const clearSession = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("physiotrack_token");
    localStorage.removeItem("physiotrack_user");
  };

  const hydrate = async () => {
    const savedUser = localStorage.getItem("physiotrack_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("physiotrack_user");
      }
    }

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await api.get("/auth/me");
      setUser(response.data.user);
      setError("");
    } catch {
      clearSession();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    hydrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const register = async ({ name, email, password }) => {
    setError("");
    const response = await api.post("/auth/register", { name, email, password });
    persistSession(response.data.token, response.data.user);
    return response.data.user;
  };

  const login = async ({ email, password }) => {
    setError("");
    const response = await api.post("/auth/login", { email, password });
    persistSession(response.data.token, response.data.user);
    return response.data.user;
  };

  const logout = () => {
    clearSession();
  };

  const hasRole = (roles = []) => {
    if (!user?.roles?.length) {
      return false;
    }
    return roles.some((role) => user.roles.includes(role));
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      error,
      isAuthenticated: Boolean(token && user),
      register,
      login,
      logout,
      hasRole,
      setError
    }),
    [user, token, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}