// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD0f1SOspkWxfL-_1x6FopiGMBaTvW0zEI",
  authDomain: "movie-mania-526d9.firebaseapp.com",
  projectId: "movie-mania-526d9",
  storageBucket: "movie-mania-526d9.appspot.com",
  messagingSenderId: "281405459763",
  appId: "1:281405459763:web:8747660aa7bfe46d088246",
  measurementId: "G-N8HHSMMSHP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
