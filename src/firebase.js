// Firebase configuration and initialization
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAR5IFA9R4hhy78XGmDzUWeBJ2_lDhKdIo",
  authDomain: "acehackathon-b64f8.firebaseapp.com",
  projectId: "acehackathon-b64f8",
  storageBucket: "acehackathon-b64f8.firebasestorage.app",
  messagingSenderId: "162890840986",
  appId: "1:162890840986:web:dd3a5d480e74b40e7b5823",
  measurementId: "G-6CYPZYR40Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
