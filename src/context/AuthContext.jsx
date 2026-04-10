/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useEffect } from 'react';
import { 
  auth, 
  googleProvider,
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged
} from '../firebase/auth';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true);
  
  const [skillHistory, setSkillHistory] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const loginWithGoogle = async () => {
    return await signInWithPopup(auth, googleProvider);
  };

  const loginWithEmail = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password);
  };

  const signupWithEmail = async (email, password, name) => {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    
    // Static import resolves import errors 
    await updateProfile(res.user, { displayName: name });
    
    setUser({
      uid: res.user.uid,
      email: res.user.email,
      name: name
    });
    return res;
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setSkillHistory([]); // Clear local session history on logout
    } catch (error) {
      console.error(error);
    }
  };

  const addSkillToHistory = (skill, suggestion) => {
    if (!user) return;
    setSkillHistory(prev => [...prev, { skill, suggestion, date: new Date().toISOString() }]);
  };

  const value = {
    user,
    skillHistory,
    loginWithGoogle,
    loginWithEmail,
    signupWithEmail,
    logout,
    addSkillToHistory
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
