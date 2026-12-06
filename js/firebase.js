export const firebaseConfig = {
  apiKey: "AIzaSyCUaHL-M3ragvWpiYX1KqbLnQPj0yIkshY",
  authDomain: "tntfinance-de7a8.firebaseapp.com",
  projectId: "tntfinance-de7a8",
  storageBucket: "tntfinance-de7a8.firebasestorage.app",
  messagingSenderId: "366925676613",
  appId: "1:366925676613:web:a165cfed1a6da332ece32c",
  measurementId: "G-FHGWG7DZ06"
};

export function firebaseIsConfigured() {
  return Object.values(firebaseConfig).every(v => v !== "");
}
