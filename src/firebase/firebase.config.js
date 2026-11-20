
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDltXsbCeIKaXGq3CfIu0AKr79NzjuIwjc",
  authDomain: "fir-auth-basic-e4ede.firebaseapp.com",
  projectId: "fir-auth-basic-e4ede",
  storageBucket: "fir-auth-basic-e4ede.firebasestorage.app",
  messagingSenderId: "80200394291",
  appId: "1:80200394291:web:9989b8a808572569aae546"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
