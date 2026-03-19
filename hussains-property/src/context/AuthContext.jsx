import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null if logged out
  const [loading, setLoading] = useState(true);

  // Simulate loading user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('hussain_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login - in reality, this would hit an API
    // Roles: Buyer, Seller, Agent, Admin
    const mockUser = { id: 1, email, name: email.split('@')[0], role: 'Buyer' };
    setUser(mockUser);
    localStorage.setItem('hussain_user', JSON.stringify(mockUser));
  };

  const register = (data) => {
    // Mock register
    const mockUser = { id: 2, ...data };
    setUser(mockUser);
    localStorage.setItem('hussain_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hussain_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
