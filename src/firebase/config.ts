import { initializeApp, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCf36jv132BvGcOEBhJm_kvU-zvoQIVmuU",
  authDomain: "lesson4-bf869.firebaseapp.com",
  projectId: "lesson4-bf869",
  storageBucket: "lesson4-bf869.firebasestorage.app",
  messagingSenderId: "936061156800",
  appId: "1:936061156800:web:30ba08132d46d44fec9c25"
};

let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {

  app = getApp();
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export const database = getDatabase(app);
export default app;