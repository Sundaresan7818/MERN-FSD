import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { authApi } from "../api/authApi";
import { setUnauthorizedHandler } from "../api/axiosClient";

const AuthContext = createContext(null);

function getUser(response) {
  const data = response?.data?.data;
  return data?.user || data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [sessionMessage, setSessionMessage] = useState("");
  const navigate = useNavigate();

  const clearSession = useCallback((message = "") => {
  sessionStorage.removeItem("wasLoggedIn");
  setUser(null);
  setStatus("guest");
  setSessionMessage(message);
  navigate("/login", {
    replace: true,
    state: message ? { message } : null
  });
}, [navigate]);

  const restoreSession = useCallback(async () => {
  setStatus("loading");

  try {
    const response = await authApi.me();
    setUser(getUser(response));
    setStatus("authenticated");
    sessionStorage.setItem("wasLoggedIn", "true");
    setSessionMessage("");
  } catch (error) {
    const message = error.response?.data?.message;
    const wasLoggedIn = sessionStorage.getItem("wasLoggedIn");

    if (
      error.response?.status === 401 &&
      (wasLoggedIn === "true" ||
        message === "Invalid or expired token" ||
        message === "User no longer exists")
    ) {
      clearSession("Session expired. Please log in again.");
      return;
    }

    setUser(null);
    setStatus("guest");
  }
}, [clearSession]);
  const login = useCallback(async (credentials) => {
    const response = await authApi.login(credentials);
    setUser(getUser(response));
    setStatus("authenticated");
    sessionStorage.setItem("wasLoggedIn", "true");
    setSessionMessage("");
    return response;
  }, []);

  const register = useCallback((details) => authApi.register(details), []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
      setStatus("guest");
      sessionStorage.removeItem("wasLoggedIn");
      setSessionMessage("");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    setUnauthorizedHandler(() => clearSession("Session expired. Please log in again."));
    restoreSession();
    return () => setUnauthorizedHandler(null);
  }, [clearSession, restoreSession]);

  const value = useMemo(() => ({
    user, status, sessionMessage, setSessionMessage,
    login, register, logout, restoreSession
  }), [user, status, sessionMessage, login, register, logout, restoreSession]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}