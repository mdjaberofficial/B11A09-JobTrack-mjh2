// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC8IC6aLH9zbPrIPCPGtgkwKyRnxGvPisk",
  authDomain: "job-track-website-36bb6.firebaseapp.com",
  projectId: "job-track-website-36bb6",
  storageBucket: "job-track-website-36bb6.firebasestorage.app",
  messagingSenderId: "530946069165",
  appId: "1:530946069165:web:e16b27664a3d831e7e2c24",
  measurementId: "G-P2S3HJ3L96"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
