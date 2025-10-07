// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {   apiKey: "AIzaSyClOvvGShdbPVz1y1x19-zWPt-ZS0-iw10",   authDomain: "app-store-97819.firebaseapp.com",   databaseURL: "https://app-store-97819-default-rtdb.firebaseio.com",   projectId: "app-store-97819",   storageBucket: "app-store-97819.firebasestorage.app",   messagingSenderId: "368422429781",   appId: "1:368422429781:web:96c6c448e017cdc2f6a0dc",   measurementId: "G-Q9LGLR7XLZ" 

// Export the initialized services
export { app, analytics, db };