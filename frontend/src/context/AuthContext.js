// frontend/src/context/AuthContext.js
import React, { createContext, useEffect, useState } from 'react';

// Named export: AuthContext
export const AuthContext = createContext({
  token: null,
  user: null,
  login: () => {},
  logout: () => {},
});

// Named export: AuthProvider
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  // Load stored auth on first load
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken) setToken(storedToken);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const login = (jwtToken, userData) => {
    setToken(jwtToken);
    localStorage.setItem('token', jwtToken);

    if (userData) {
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Default export 
export default AuthContext;
