import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verify = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const res = await axios.get("/api/auth/verify", { headers: { Authorization: `Bearer ${token}` } });
          if (res.data.success) setUser(res.data.user);
          else { setUser(null); localStorage.removeItem("token"); }
        } else setUser(null);
      } catch { setUser(null); localStorage.removeItem("token"); }
      finally   { setLoading(false); }
    };
    verify();
  }, []);

  const login  = (data) => { setUser(data.user); localStorage.setItem("token", data.token); };
  const logout = ()     => { setUser(null); localStorage.removeItem("token"); };

  return <AuthContext.Provider value={{ user, login, logout, loading }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
export default AuthProvider;
