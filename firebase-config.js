import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAcJAk2HWXjUd17D_LQqGsYaEIiVvdAH9Y",
    authDomain: "logistic-management-77548.firebaseapp.com",
    databaseURL: "https://logistic-management-77548-default-rtdb.firebaseio.com",
    projectId: "logistic-management-77548",
    storageBucket: "logistic-management-77548.appspot.com",
    messagingSenderId: "978465458550",
    appId: "1:978465458550:web:dff2509520a18d028a5257",
    measurementId: "G-2QH8Y8SKWK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
console.log("Firebase Connected Successfully!");