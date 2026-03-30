import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, collection, addDoc, updateDoc, doc, serverTimestamp, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkmOlUMjaEOvd4n0p_yrk5H9ooG5OGI3U",
  authDomain: "printflow-8ff2b.firebaseapp.com",
  projectId: "printflow-8ff2b",
  storageBucket: "printflow-8ff2b.firebasestorage.app",
  messagingSenderId: "1060830864315",
  appId: "1:1060830864315:web:7aa40f769d8edc84f6da9e",
  measurementId: "G-WJE88ZVGEL"
};

const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);

/** Helper to create a new print job in Firestore */
export async function createJobRecord(jobId, jobData) {
  try {
    const jobRef = doc(db, 'jobs', jobId);
    await setDoc(jobRef, {
      ...jobData,
      status: 'queued', // idle | queued | uploaded | printing | ready
      progress: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return jobRef;
  } catch (error) {
    console.error("Error creating job record:", error);
    throw error;
  }
}

/** Helper to update an existing job */
export async function updateJobRecord(jobId, updates) {
  try {
    const jobRef = doc(db, 'jobs', jobId);
    await updateDoc(jobRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error updating job record:", error);
    throw error;
  }
}
