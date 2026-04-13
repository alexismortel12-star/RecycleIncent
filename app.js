// Import the Firebase modules from the official Google CDN (v10 modular SDK)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getDatabase, ref, get, child } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

// ==========================================
// 🛠️ FIREBASE CONFIGURATION ZONE 🛠️
// ==========================================
// Your web app's live Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkMUy3T1vJPgPneU5CSWfanqPGQB0ftPQ",
  authDomain: "recycleincent-pro.firebaseapp.com",
  databaseURL: "https://recycleincent-pro-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "recycleincent-pro",
  storageBucket: "recycleincent-pro.firebasestorage.app",
  messagingSenderId: "385204830882",
  appId: "1:385204830882:web:9554f6a320b7f408bf0dfb"
};
// ==========================================

// Initialize Firebase and the Database
const app = initializeApp(firebaseConfig);
const dbRef = ref(getDatabase(app));

// Grab the HTML elements we need to control
const loginForm = document.getElementById('login-form');
const loginArea = document.getElementById('login-area');
const loggedInArea = document.getElementById('logged-in-area');
const userNameDisplay = document.getElementById('user-name-display');
const userPointsDisplay = document.getElementById('user-points-display');
const btnLogout = document.getElementById('btn-logout');
const btnLogin = document.getElementById('btn-login');

// Handle the Login Submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop the page from reloading

    // 1. Get what the user typed
    const inputName = document.getElementById('username').value.trim();
    // Convert RFID to uppercase to ensure it perfectly matches the database
    const inputRFID = document.getElementById('password').value.trim().toUpperCase(); 

    // Change button text so they know it is loading
    const originalBtnText = btnLogin.innerText;
    btnLogin.innerText = "Checking Database...";
    btnLogin.disabled = true;

    // 2. Search Firebase for that specific RFID
    get(child(dbRef, `Users/${inputRFID}`)).then((snapshot) => {
        if (snapshot.exists()) {
            const userData = snapshot.val();
            
            // 3. Verify the Name matches the RFID
            // Using .toUpperCase() on both so "ENGR. RIZANDY ARROYO" matches perfectly regardless of capitalization
            if (userData.name.toUpperCase() === inputName.toUpperCase()) {
                
                // Login Success! Update the screen
                userNameDisplay.innerText = userData.name;
                
                // Format points to show 2 decimal places (e.g., 15.00)
                userPointsDisplay.innerText = parseFloat(userData.points).toFixed(2); 

                // Hide login, show points dashboard
                loginArea.style.display = 'none';
                loggedInArea.style.display = 'flex';
                
                // Clear the form inputs for the next person
                loginForm.reset();

            } else {
                alert("Login Failed: The name does not match the registered RFID.");
            }
        } else {
            alert("Login Failed: RFID not found in the system.");
        }
    }).catch((error) => {
        console.error(error);
        alert("Connection Error: Could not reach the database. Check your internet or Firebase Config.");
    }).finally(() => {
        // Reset the button back to normal
        btnLogin.innerText = originalBtnText;
        btnLogin.disabled = false;
    });
});

// Handle the Logout Button
btnLogout.addEventListener('click', () => {
    // Hide dashboard, show login
    loggedInArea.style.display = 'none';
    loginArea.style.display = 'flex';
});