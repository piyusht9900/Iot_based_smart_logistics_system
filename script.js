// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue, remove } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyAcJAk2HWXjUd17D_LQqGsYaEIiVvdAH9Y",
    authDomain: "logistic-management-77548.firebaseapp.com",
    databaseURL: "https://logistic-management-77548-default-rtdb.firebaseio.com",
    projectId: "logistic-management-77548",
    storageBucket: "logistic-management-77548.appspot.com",
    messagingSenderId: "978465458550",
    appId: "1:978465458550:web:dff2509520a18d028a5257"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const logsRef = ref(database, "RFID_Logs");

// Function to update HTML table
function displayData(data) {
    let output = "";
    Object.keys(data).forEach(uid => {
        Object.keys(data[uid]).forEach(entryKey => {
            const entry = data[uid][entryKey];
            output += `<tr>
                        <td>${uid}</td>
                        <td>${entry.status}</td>
                        <td>${entry.timestamp}</td>
                        <td>
                            <button onclick="deleteEntry('${uid}', '${entryKey}')" style="background:red;color:white;padding:5px 10px;border:none;border-radius:5px;cursor:pointer;">
                                Delete
                            </button>
                        </td>
                      </tr>`;
        });
    });
    document.getElementById("rfidTableBody").innerHTML = output;
}

// Fetch and display data
onValue(logsRef, (snapshot) => {
    if (snapshot.exists()) {
        displayData(snapshot.val());
    } else {
        document.getElementById("rfidTableBody").innerHTML = "<tr><td colspan='4'>No data found</td></tr>";
    }
}, (error) => {
    console.error("Error reading data:", error);
});

// Delete function
window.deleteEntry = function(uid, entryKey) {
    if (confirm("Are you sure you want to delete this entry?")) {
        const entryRef = ref(database, `RFID_Logs/${uid}/${entryKey}`);
        remove(entryRef)
            .then(() => {
                alert("Entry deleted successfully!");
            })
            .catch((error) => {
                alert("Error deleting entry: " + error.message);
            });
    }
};
