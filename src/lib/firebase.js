import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBCEI_jSrHBPZJllWvlrjnmGUTqxtydly4",
  authDomain: "sederhana-afd65.firebaseapp.com",
  projectId: "sederhana-afd65",
  storageBucket: "sederhana-afd65.firebasestorage.app",
  messagingSenderId: "688346129976",
  appId: "1:688346129976:web:c105bf56749dfbc8dca8cd",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
