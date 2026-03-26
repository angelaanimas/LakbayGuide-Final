// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDpaBbMQgg4PPcgy--7K8ksdbqjrsts8ck",
  authDomain: "lakbayguide-032626.firebaseapp.com",
  projectId: "lakbayguide-032626",
  storageBucket: "lakbayguide-032626.firebasestorage.app",
  messagingSenderId: "705258978034",
  appId: "1:705258978034:web:7bd178400051fb7800ae6b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); // ✅ REQUIRED