import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQO0sSoGHt0DOLK0vebbIRhcmGhGf0epA",
  authDomain: "react-chat-app-da4d7.firebaseapp.com",
  databaseURL: "https://react-chat-app-da4d7-default-rtdb.firebaseio.com",
  projectId: "react-chat-app-da4d7",
  storageBucket: "react-chat-app-da4d7.firebasestorage.app",
  messagingSenderId: "902474450167",
  appId: "1:902474450167:web:a528de845a328922f4bff2",
  measurementId: "G-4LXJ6T62CB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
