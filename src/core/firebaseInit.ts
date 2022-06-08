import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFunctions } from "firebase/functions";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

let firebaseConfig;
if (process.env.REACT_APP_FIREBASE_PROJECT === "boka-pass") {
  firebaseConfig = {
    apiKey: "AIzaSyAr4wXckaX8vz-yS38GW8GsIIsmdEex_sg",
    authDomain: "boka-pass.firebaseapp.com",
    projectId: "boka-pass",
    storageBucket: "boka-pass.appspot.com",
    messagingSenderId: "708048380535",
    appId: "1:708048380535:web:86f9f6a3f545e3e0e2dc72",
    measurementId: "G-N06X2HBDY7",
  };
} else if (process.env.REACT_APP_FIREBASE_PROJECT === "dev-boka-pass") {
  firebaseConfig = {
    apiKey: "AIzaSyAkcspc8N-FqOJW-QPiAMzB4W51jJszxCA",
    authDomain: "dev-boka-pass.firebaseapp.com",
    projectId: "dev-boka-pass",
    storageBucket: "dev-boka-pass.appspot.com",
    messagingSenderId: "501940275412",
    appId: "1:501940275412:web:d1b66040f0a744be92d341",
    measurementId: "G-KDQ56GNMN1",
  };
} else {
  console.warn(
    "No firebase project set. Use `npm run start:boka-pass` for production project or `npm run start:boka-pass-dev` for development project "
  );
  process.exit(1);
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const analytics = getAnalytics(app);
export const functions = getFunctions(app);
export const firestore = getFirestore(app);
export const database = getDatabase(app);
