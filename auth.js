// Import Firebase SDK
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4-VH5-qTE6qTrbFdl7n5RGVz5ZN-rCSU",
  authDomain: "srkr-pdfs-website.firebaseapp.com",
  projectId: "srkr-pdfs-website",
  storageBucket: "srkr-pdfs-website.firebasestorage.app",
  messagingSenderId: "927402606650",
  appId: "1:927402606650:web:5d44e2306916cc98f57503",
  measurementId: "G-Q23D312HF8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Sign Up Function
const signUp = async (email, password) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        alert("Signup successful! Welcome, " + userCredential.user.email);
    } catch (error) {
        alert(error.message);
    }
};

// Login Function
const login = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        alert("Login successful! Welcome back, " + userCredential.user.email);
    } catch (error) {
        alert(error.message);
    }
};

// Logout Function
const logout = async () => {
    try {
        await signOut(auth);
        alert("Logged out successfully.");
    } catch (error) {
        alert(error.message);
    }
};

// Export functions for use in HTML files
export { signUp, login, logout };
