import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCxHrTNHilSysJrf7YnlUZwsOOF5Mlp4FM",
  authDomain: "workoutplanner-8ac8b.firebaseapp.com",
  projectId: "workoutplanner-8ac8b",
  storageBucket: "workoutplanner-8ac8b.firebasestorage.app",
  messagingSenderId: "656457753776",
  appId: "1:656457753776:web:a0203428149fff3336c775",
  measurementId: "G-DNW9T679BM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);