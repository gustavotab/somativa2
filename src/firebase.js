import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB8AA1EJ1_dsVdklXSuynpLZXU1bBrjcXk",
  authDomain: "somativa2-ac5ad.firebaseapp.com",
  projectId: "somativa2-ac5ad",
  storageBucket: "somativa2-ac5ad.firebasestorage.app",
  messagingSenderId: "595011896321",
  appId: "1:595011896321:web:224630b0663314095f6c00"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);