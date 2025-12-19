// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCJ_tJJXthDsaxt0M6kdo-pqC-mcnXADLU",
  authDomain: "hyperc-imports.firebaseapp.com",
  projectId: "hyperc-imports",
  storageBucket: "hyperc-imports.firebasestorage.app",
  messagingSenderId: "584347397812",
  appId: "1:584347397812:web:299f8923bec9d094e831e1",
  measurementId: "G-CXQSTJNVT1"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);