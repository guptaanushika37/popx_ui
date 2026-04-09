import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const loggedInUser = localStorage.getItem('popx_current_user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('popx_users') || '[]');
    const existingUser = users.find(u => u.email === email && u.password === password);
    
    if (existingUser) {
      const userData = {
        name: existingUser.name,
        email: existingUser.email,
        company: existingUser.company,
      };
      setUser(userData);
      localStorage.setItem('popx_current_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const register = (userData) => {
    const users = JSON.parse(localStorage.getItem('popx_users') || '[]');
    // Check if email already exists
    if (users.some(u => u.email === userData.email)) {
      return { success: false, message: 'Email already registered' };
    }

    users.push(userData);
    localStorage.setItem('popx_users', JSON.stringify(users));
    
    // Auto-login after registration
    const loggedInUserData = {
      name: userData.name,
      email: userData.email,
      company: userData.company,
    };
    setUser(loggedInUserData);
    localStorage.setItem('popx_current_user', JSON.stringify(loggedInUserData));
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('popx_current_user');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
