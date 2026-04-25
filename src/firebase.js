import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyBlTWcf7_8fanPYb6hDlnMiO-hq4TwUt-c",
  authDomain: "techbridge-club-11118.firebaseapp.com",
  projectId: "techbridge-club-11118",
  storageBucket: "techbridge-club-11118.firebasestorage.app",
  messagingSenderId: "581478303623",
  appId: "1:581478303623:web:1cfcd39e22e1cd329f7522",
  measurementId: "G-JLL22ZQKB8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Firestore Collections (Set up for Events and Projects)
import { collection } from "firebase/firestore";
export const eventsCollection = collection(db, "events");
export const projectsCollection = collection(db, "projects");
