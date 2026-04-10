import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  updateProfile,
  onAuthStateChanged
} from "firebase/auth";
import { app } from "./config";

// Use getAuth correctly
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Export all the corrected authenticators for usage anywhere in your app
export { 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  updateProfile,
  onAuthStateChanged
};
