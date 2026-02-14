import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u) => u.email === email && u.password === password);
    if (foundUser) {
      const userData = { name: foundUser.name, email: foundUser.email, photoURL: foundUser.photoURL };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return userData;
    }
    throw new Error('Invalid email or password');
  };

  const register = async (name, email, password, photoURL = '') => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const isLongEnough = password.length >= 6;

    if (!hasUpperCase) throw new Error('Password must contain at least one uppercase letter');
    if (!hasLowerCase) throw new Error('Password must contain at least one lowercase letter');
    if (!isLongEnough) throw new Error('Password must be at least 6 characters long');

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some((u) => u.email === email)) throw new Error('User with this email already exists');

    const newUser = { name, email, photoURL, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    const userData = { name, email, photoURL };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return userData;
  };

  const loginWithGoogle = async () => {
    const googleUser = { name: 'Google User', email: 'google.user@example.com', photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop' };
    setUser(googleUser);
    localStorage.setItem('user', JSON.stringify(googleUser));
    return googleUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = async (name, photoURL = '') => {
    if (!user) throw new Error('No user logged in');
    const updatedUser = { ...user, name, photoURL };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const idx = users.findIndex((u) => u.email === user.email);
    if (idx !== -1) {
      users[idx] = { ...users[idx], name, photoURL };
      localStorage.setItem('users', JSON.stringify(users));
    }
    return updatedUser;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, loginWithGoogle, logout, updateProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}