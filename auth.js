console.log("auth.js loaded");


import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD9tZfEt7Wmqd7m8nnfWnlzH8RR20SEP4w",
  authDomain: "adminportal-eb188.firebaseapp.com",
  projectId: "adminportal-eb188",
  appId: "1:502176370518:web:3ca2fd971537a9027dd0f7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.login = function login() {
  alert("Login clicked");
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "admin.html"; 
    })
    .catch(err => alert(err.message));
};
