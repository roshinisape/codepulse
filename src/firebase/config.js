import { initializeApp } from "firebase/app";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBIz8CazEAeoMiSBxoCMYjngfFQknNMIGI",
  authDomain: "authexample-e143a.firebaseapp.com",
  projectId: "authexample-e143a",
  storageBucket: "authexample-e143a.firebasestorage.app",
  messagingSenderId: "782515374247",
  appId: "1:782515374247:web:2ef0e50f724be9d1ac3382"
};

// Initialize Firebase correctly
export const app = initializeApp(firebaseConfig);
