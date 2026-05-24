/* global __firebase_config */
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

let auth = null;
let googleProvider = null;

try {
    // Check for firebase config in environment or global variable
    const configStr = import.meta.env.VITE_FIREBASE_CONFIG || (typeof __firebase_config !== 'undefined' ? __firebase_config : null);

    if (configStr) {
        const firebaseConfig = typeof configStr === 'string' ? JSON.parse(configStr) : configStr;
        const app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        googleProvider = new GoogleAuthProvider();
    } else {
        console.warn("Firebase config not found. Google Sign-In will not work.");
    }
} catch (e) {
    console.error("Error initializing Firebase:", e);
}

export { auth, googleProvider };
