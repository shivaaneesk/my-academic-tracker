import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // currentUser will be an object: { email, username, description }
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem('currentUser');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  // Save a new user and set as current
  const signUp = ({ email, password, username, description }) => {
    // Read existing users
    const raw = localStorage.getItem('users');
    const users = raw ? JSON.parse(raw) : [];

    // Prevent duplicate email registration
    if (users.some(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }

    const user = { email, password, username, description };
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));

    // Set as current user (auto-login)
    setCurrentUser({ email, username, description });
    return { success: true };
  };

  const login = ({ email, password }) => {
    const raw = localStorage.getItem('users');
    const users = raw ? JSON.parse(raw) : [];
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid credentials' };
    }
    setCurrentUser({ email: user.email, username: user.username, description: user.description });
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const isAuthenticated = !!currentUser;

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, signUp, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
