import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

const firebaseApp = firebase.initializeApp({
apiKey: "AIzaSyBU2WRCxOUPvC-UrSczcKsjk-uTlc6nz3c",
  authDomain: "lineclone-7633d.firebaseapp.com",
  projectId: "lineclone-7633d",
  storageBucket: "lineclone-7633d.firebasestorage.app",
  messagingSenderId: "762549064362",
  appId: "1:762549064362:web:2a83e62ea423217a3df6d3",
  measurementId: "G-5LR2SECBBZ"
});

const db = firebaseApp.firestore();

const auth = firebase.auth();

export {db, auth };
