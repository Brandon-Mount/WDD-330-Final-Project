// auth.js - Handles user registration, login, and session management

export class Auth {
  constructor() {
    this.usersKey = "fitness_users";
    this.sessionKey = "fitness_session";
  }

  getUsers() {
    return JSON.parse(localStorage.getItem(this.usersKey)) || [];
  }

  saveUsers(users) {
    localStorage.setItem(this.usersKey, JSON.stringify(users));
  }

  register(username, password) {
    const users = this.getUsers();
    if (users.find((u) => u.username === username)) {
      alert("Username already exists.");
      return false;
    }
    users.push({ username, password });
    this.saveUsers(users);
    alert("Registration successful! Please log in.");
    return true;
  }

  login(username, password) {
    const users = this.getUsers();
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!user) {
      alert("Invalid credentials.");
      return false;
    }
    localStorage.setItem(this.sessionKey, JSON.stringify(user));
    window.location.href = "dashboard.html";
    return true;
  }

  logout() {
    localStorage.removeItem(this.sessionKey);
    window.location.href = "login.html";
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem(this.sessionKey));
  }

  checkAuth() {
    const user = this.getCurrentUser();
    if (!user) window.location.href = "login.html";
  }
}
