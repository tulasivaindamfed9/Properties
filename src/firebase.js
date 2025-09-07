// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBVLkL7PdNPhl8lavLjO__u1EX8LDNRnx4",
  authDomain: "reactfirebaseauth-73af2.firebaseapp.com",
  projectId: "reactfirebaseauth-73af2",
  storageBucket: "reactfirebaseauth-73af2.firebasestorage.app",
  messagingSenderId: "14487860147",
  appId: "1:14487860147:web:64c3c7d217a69e17df91c6",
  measurementId: "G-XPT6CN6MWK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app); // Initialize and export auth

export { auth };