// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAhLC6LVyAhiG8hCQal2JFibtzG9Ryis7c",
  authDomain: "codebluz.firebaseapp.com",
  projectId: "codebluz",
  storageBucket: "codebluz.firebasestorage.app",
  messagingSenderId: "1063362445389",
  appId: "1:1063362445389:web:405a9c7af6ee7161755c04",
  measurementId: "G-RK5WRN2TYP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);