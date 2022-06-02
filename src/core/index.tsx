import { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFunctions } from "firebase/functions";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

import AuthProvider from "./providers/auth";
import ThemeProvider from "./providers/theme";

interface CoreProps {
  children: ReactNode;
}

const firebaseConfig = {
  apiKey: "AIzaSyAkcspc8N-FqOJW-QPiAMzB4W51jJszxCA",
  authDomain: "dev-boka-pass.firebaseapp.com",
  projectId: "dev-boka-pass",
  storageBucket: "dev-boka-pass.appspot.com",
  messagingSenderId: "501940275412",
  appId: "1:501940275412:web:d1b66040f0a744be92d341",
  measurementId: "G-KDQ56GNMN1",
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const analytics = getAnalytics(app);
export const functions = getFunctions(app);
export const firestore = getFirestore(app);
export const database = getDatabase(app);

export default function Core({ children }: CoreProps) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>{children}</BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}
