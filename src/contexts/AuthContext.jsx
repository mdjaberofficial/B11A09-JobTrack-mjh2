import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  updateProfile as firebaseUpdateProfile,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import app from '../firebase/firebase.config.js';

export const AuthContext = createContext(null);
const auth = getAuth(app);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          uid: currentUser.uid,
          name: currentUser.displayName,
          email: currentUser.email,
          photoURL: currentUser.photoURL,
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const register = async (name, email, password, photoURL = '') => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // 1. Update Profile on Firebase
    await firebaseUpdateProfile(userCredential.user, {
      displayName: name,
      photoURL: photoURL,
    });

    // 2. CRITICAL FIX: Manually update local state immediately
    // This ensures the profile picture shows up without needing a refresh
    setUser({
        uid: userCredential.user.uid,
        email: email,
        name: name,
        photoURL: photoURL
    });

    return userCredential.user;
  };

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const googleSignIn = () => {
    const googleProvider = new GoogleAuthProvider();
    return signInWithPopup(auth, googleProvider);
  };

  const logout = () => {
    return signOut(auth);
  };

  const updateProfile = async (name, photoURL = '') => {
    if (!auth.currentUser) throw new Error('No user logged in');

    await firebaseUpdateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoURL,
    });
    
    // Update local state immediately here as well
    setUser(prevUser => ({
        ...prevUser,
        name: name,
        photoURL: photoURL
    }));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, googleSignIn, logout, updateProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}