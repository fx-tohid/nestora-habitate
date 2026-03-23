import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase/firebase.config';
import { ToastContainer } from 'react-toastify';

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)

    const signUpUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signInPopUp = (provider) => {
        return signInWithPopup(auth, provider);
    }

    const signInUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    useEffect(() => {
        // onAuthStateChanged(auth)
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            console.log(currentUser)
        })
        return () => {
            unSubscribe();
        }
    }, [])

    const authDatas = {
        signUpUser,
        signInPopUp,
        signInUser,
        user,
        setUser
    }



    return (
        <AuthContext value={authDatas}>
            {children}
            <ToastContainer />
        </AuthContext>
    );
};

export default AuthProvider;