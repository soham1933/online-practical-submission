import React, { createContext, useContext, useState } from "react";
import * as authAPI from "../api/authAPI";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(!!localStorage.getItem("adminToken"));

  const login = async (email, password) => {
    const res = await authAPI.login(email, password);
    if (res.success) {
      setToken(res.token);
      setUser(res.user);
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
    }
    return res;
  };

  const adminLogin = async (email, password) => {
    const res = await authAPI.adminLogin(email, password);
    if (res.success) {
      localStorage.setItem("adminToken", res.token);
      setIsAdminAuthenticated(true);
    }
    return res;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setIsAdminAuthenticated(false);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("adminToken");
  };

  return (
    <AuthContext.Provider value={{ token, user, login, adminLogin, logout, isAdminAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;