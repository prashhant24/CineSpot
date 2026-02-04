// --- Auth (no DB: users & session in localStorage / sessionStorage) ---

var USERS_KEY = "cinespot_users";
var CURRENT_USER_KEY = "cinespot_currentUser";
var ALL_BOOKINGS_KEY = "cinespot_allBookings";
var ADMIN_USER = "admin";
var ADMIN_PASS = "admin123";

function getUsers() {
  try {
    var raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    var raw = sessionStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user) {
  sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

function isLoggedIn() {
  return !!getCurrentUser();
}

function logout() {
  sessionStorage.removeItem(CURRENT_USER_KEY);
  window.location.href = "index.html";
}

function login(email, password) {
  var users = getUsers();
  var user = users.find(function(u) { return (u.email || "").toLowerCase() === (email || "").toLowerCase() && u.password === password; });
  if (!user) return null;
  setCurrentUser({ name: user.name, email: user.email, phone: user.phone || "" });
  return user;
}

function register(name, email, phone, password) {
  var users = getUsers();
  var exists = users.some(function(u) { return (u.email || "").toLowerCase() === (email || "").toLowerCase(); });
  if (exists) return { error: "Email already registered." };
  users.push({ name: name, email: email, phone: phone || "", password: password });
  saveUsers(users);
  setCurrentUser({ name: name, email: email, phone: phone || "" });
  return { user: { name: name, email: email, phone: phone } };
}

function requireAuth(redirectToBooking) {
  if (isLoggedIn()) return true;
  var url = "login.html?returnUrl=" + encodeURIComponent(redirectToBooking || "booking.html");
  window.location.replace(url);
  return false;
}

function updateNavAuth() {
  var loginEl = document.getElementById("navLogin");
  var logoutEl = document.getElementById("navLogout");
  if (loginEl) loginEl.style.display = isLoggedIn() ? "none" : "";
  if (logoutEl) logoutEl.style.display = isLoggedIn() ? "" : "none";
}

// --- Bookings list (for admin screen) ---

function getAllBookings() {
  try {
    var raw = localStorage.getItem(ALL_BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function addBooking(booking) {
  var list = getAllBookings();
  booking.id = Date.now();
  booking.date = new Date().toISOString();
  list.push(booking);
  localStorage.setItem(ALL_BOOKINGS_KEY, JSON.stringify(list));
}

// --- Admin ---

function isAdminLoggedIn() {
  return sessionStorage.getItem("cinespot_admin") === "true";
}

function adminLogin(username, password) {
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    sessionStorage.setItem("cinespot_admin", "true");
    return true;
  }
  return false;
}

function adminLogout() {
  sessionStorage.removeItem("cinespot_admin");
}
