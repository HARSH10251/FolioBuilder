// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyDeDwjOBCtpx_ZShd1bKLNw9x3tdqVroz0",
//   authDomain: "folio-aeb03.firebaseapp.com",
//   projectId: "folio-aeb03",
//   storageBucket: "folio-aeb03.firebasestorage.app",
//   messagingSenderId: "695037198910",
//   appId: "1:695037198910:web:d779a1c9da6bd73568076f",
//   measurementId: "G-012LYC5N4W"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Initialize Analytics only in production
// let analytics;
// if (process.env.NODE_ENV === 'production') {
//   analytics = getAnalytics(app);
// }

// export { app, analytics };

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDmek5BLyQyi6888OW6kpFjCfeFvcShdqE",
  authDomain: "portify-cc5d0.firebaseapp.com",
  projectId: "portify-cc5d0",
  storageBucket: "portify-cc5d0.firebasestorage.app",
  messagingSenderId: "116082404491",
  appId: "1:116082404491:web:7dffa18733f3324642f88e",
  measurementId: "G-FPRNB0ZY43"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

// Initialize and Export Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// This fixes your 'firebaseReady' error
export const firebaseReady = true; 

export default app;