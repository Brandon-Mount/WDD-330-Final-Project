// ui.js - Handles UI interactions for login and dashboard

import { Auth } from "./auth.js";
const auth = new Auth();

// Login / Register page logic
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = e.target.username.value;
      const password = e.target.password.value;
      auth.login(username, password);
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = e.target.username.value;
      const password = e.target.password.value;
      auth.register(username, password);
    });
  }

  // Dashboard logic
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    auth.checkAuth();
    logoutBtn.addEventListener("click", () => auth.logout());

    // Example dynamic content
    const user = auth.getCurrentUser();
    document.getElementById(
      "welcome"
    ).textContent = `Welcome, ${user.username}!`;

    // Load Exercise API sample
    import("./exercise-api.js").then((module) => {
      module.loadExercises();
    });
  }
});
