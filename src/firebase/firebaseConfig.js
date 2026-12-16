
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCJ_tJJXthDsaxt0M6kdo-pqC-mcnXADLU",
  authDomain: "hyperc-imports.firebaseapp.com",
  projectId: "hyperc-imports",
  storageBucket: "hyperc-imports.firebasestorage.app",
  messagingSenderId: "584347397812",
  appId: "1:584347397812:web:299f8923bec9d094e831e1",
  measurementId: "G-CXQSTJNVT1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

if (typeof window !== "undefined") {
  isSupported()
    .then((suportado) => {
      if (suportado) getAnalytics(app);
    })
    .catch((erro) => {
      console.warn("Analytics indisponível:", erro);
    });
}

export default app;
