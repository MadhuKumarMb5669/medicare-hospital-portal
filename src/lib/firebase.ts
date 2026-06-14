import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCJ7HsoqrggUSRgrRiUsJ3T_3RukHZxlgM",
  authDomain: "medicare-hospital-84335.firebaseapp.com",
  projectId: "medicare-hospital-84335",
  storageBucket: "medicare-hospital-84335.firebasestorage.app",
  messagingSenderId: "1000280900049",
  appId: "1:1000280900049:web:fe2dae29bea877ad26a0f0",
  measurementId: "G-X3M4H915M2"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
