import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import Loader from '../../Loading/Loader';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../Firebase/_firebase.init';

const AuthProvider = ({children}) => {

    const googleProvider = new GoogleAuthProvider();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

  const createUser = async (email, password) =>{
    setLoading(true)
    try{
      const result = await createUserWithEmailAndPassword(auth, email, password);
      return result;
    } catch {
      setLoading(false);
      throw Error;
    }
  }
  const signInUser =  async (email, password)=>{
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
    return result;
    }catch{
      setLoading(false);
      throw Error;
    }

  }

  const resetPassword = async (email) => {
  setLoading(true);
  try {
    await sendPasswordResetEmail(auth, email);
    setLoading(false);
    return true;
  } catch (error) {
    setLoading(false);
    throw error;
  }
};


   const signOutUser = () => {
  setLoading(true);
  return signOut(auth)
    .finally(() => setLoading(false));
};

   const signInWithGoogle = () => {
  setLoading(true);
  return signInWithPopup(auth, googleProvider)
    .then(result => {
      setUser(result.user);
      setLoading(false);
      return result;
    })
    .catch(error => {
      setLoading(false);
      throw error;
    });
};
  
   const updateUserProfile = (name, photoURL) => {
  if (!auth.currentUser) return;

  setLoading(true);
  return updateProfile(auth.currentUser, {
    displayName: name,
    photoURL: photoURL,
  })
    .then(() => {
      setUser({...auth.currentUser,displayName: name,photoURL: photoURL,
      });
      setLoading(false);
    })
    .catch((error) => {
      setLoading(false);
      throw error;
    });
};

   useEffect(()=>{
    const unsubscriber = onAuthStateChanged(auth, (currectUser)=>{
        setUser(currectUser);
        setLoading(false);
    })
    return ()=> unsubscriber;
   },[])


    const appInfo = {
        user,
        createUser,
        signInUser,
        signOutUser,
        signInWithGoogle,
        updateUserProfile,
        resetPassword
    }


    return <AuthContext.Provider value={appInfo}>
       {loading ? (
        <Loader></Loader>
      ) : (
        children
      )}
    </AuthContext.Provider>
};

export default AuthProvider;