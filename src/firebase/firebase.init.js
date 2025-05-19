// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBfv6bHO9tkuvz0yX-vkjWxhXPL8tcDV9Q",
  authDomain: "mango-tree-store.firebaseapp.com",
  projectId: "mango-tree-store",
  storageBucket: "mango-tree-store.firebasestorage.app",
  messagingSenderId: "295985309997",
  appId: "1:295985309997:web:4bdea1930203e7f819cba4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);