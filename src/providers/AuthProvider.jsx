import { createContext, useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  fetchSignInMethodsForEmail,
  GoogleAuthProvider,
  GithubAuthProvider,
  linkWithCredential,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import { auth } from "../firebase/firebase.config";

// Create Authentication Context
export const AuthContext = createContext(null);

// Google Provider
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account",
});

// GitHub Provider
const githubProvider = new GithubAuthProvider();

// Ask GitHub for the user's email, so we can detect an existing account
// even when the GitHub profile email is private.
githubProvider.addScope("user:email");

// Handles "auth/account-exists-with-different-credential".
// This happens when the GitHub email already belongs to an account created
// with another method (Google or Email/Password).
const resolveAccountExistsError = async (error) => {
  const pendingCredential = GithubAuthProvider.credentialFromError(error);
  const email = error.customData?.email;

  if (!pendingCredential || !email) {
    throw error;
  }

  const methods = await fetchSignInMethodsForEmail(auth, email);

  // Existing account uses Google: sign in with Google, then link GitHub to it
  if (methods.includes("google.com")) {
    const googleResult = await signInWithPopup(auth, googleProvider);

    // The user must pick the same Google account, otherwise we would
    // link GitHub to the wrong account.
    if (googleResult.user.email?.toLowerCase() !== email.toLowerCase()) {
      await signOut(auth);
      throw new Error(
        `Please choose the Google account ${email} to link your GitHub login.`
      );
    }

    await linkWithCredential(googleResult.user, pendingCredential);
    return googleResult;
  }

  // Existing account uses Email/Password: the user has to log in with it
  if (methods.includes("password")) {
    throw new Error(
      "This email is already registered with Email & Password. Please login with your password."
    );
  }

  // Unknown method (for example when email enumeration protection is on)
  throw new Error(
    "This email is already registered with another login method. Please login with that method."
  );
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Register with Email and Password
  const createUser = (email, password) => {
    setLoading(true);

    return createUserWithEmailAndPassword(auth, email, password)
      .finally(() => setLoading(false));
  };

  // Login with Email and Password
  const signInUser = (email, password) => {
    setLoading(true);

    return signInWithEmailAndPassword(auth, email, password)
      .finally(() => setLoading(false));
  };

  // Login with Google
  const signInWithGoogle = () => {
    setLoading(true);

    return signInWithPopup(auth, googleProvider)
      .finally(() => setLoading(false));
  };

  // Login with GitHub
  const signInWithGithub = async () => {
    setLoading(true);

    try {
      return await signInWithPopup(auth, githubProvider);
    } catch (error) {
      if (error.code === "auth/account-exists-with-different-credential") {
        return await resolveAccountExistsError(error);
      }

      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logOut = () => {
    setLoading(true);

    return signOut(auth)
      .finally(() => setLoading(false));
  };

  // Firebase Authentication Observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("Current User:", currentUser);

      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Share Authentication Data
  const authInfo = {
    user,
    loading,
    createUser,
    signInUser,
    signInWithGoogle,
    signInWithGithub,
    logOut,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;