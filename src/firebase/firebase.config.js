// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCcu7KD-VAja_0gqnVjyKpCAu-p0sTfdc0",
    authDomain: "nestora-habitate.firebaseapp.com",
    projectId: "nestora-habitate",
    storageBucket: "nestora-habitate.firebasestorage.app",
    messagingSenderId: "337085154052",
    appId: "1:337085154052:web:f9972ff8ab4adfd5ff0651"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)