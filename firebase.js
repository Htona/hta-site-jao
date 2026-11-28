
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Configurações do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyALCGllhvcJR2zw3o3akmkX-2SNRWJXJF4",
  authDomain: "site-dmd-26-hta.firebaseapp.com",
  projectId: "site-dmd-26-hta",
  storageBucket: "site-dmd-26-hta.firebasestorage.app",
  messagingSenderId: "592389863460",
  appId: "1:592389863460:web:1c79991f9ce525f48200b1"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Conecta ao banco de dados Firestore
export const db = getFirestore(app);
