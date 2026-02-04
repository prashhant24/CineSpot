// --- Mobile Menu Toggle ---
function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  if (navLinks) {
    navLinks.classList.toggle("active");
  }
}

// Close menu when a link is clicked
document.addEventListener("DOMContentLoaded", function() {
  const navLinks = document.getElementById("navLinks");
  if (navLinks) {
    const links = navLinks.querySelectorAll("a");
    links.forEach(link => {
      link.addEventListener("click", function() {
        navLinks.classList.remove("active");
      });
    });
  }
});

// --- Home: Book Now button (require login) ---
function goToBooking() {
  if (typeof isLoggedIn === "function" && !isLoggedIn()) {
    window.location.href = "login.html?returnUrl=" + encodeURIComponent("booking.html");
    return;
  }
  window.location.href = "booking.html";
}

// --- Home: when user clicks "Book Tickets" on a movie card ---
function selectMovie(movie) {
  localStorage.setItem("selectedMovie", movie);
  if (typeof isLoggedIn === "function" && !isLoggedIn()) {
    window.location.href = "login.html?returnUrl=" + encodeURIComponent("booking.html");
    return;
  }
  window.location.href = "booking.html";
}

// --- Booking page: calculate total and update Pay button ---
function calculateAmount() {
  var priceEl = document.getElementById("seatType");
  var seatsEl = document.getElementById("seatCount");
  var totalEl = document.getElementById("totalAmount");
  var payAmountEl = document.getElementById("payAmount");

  if (!priceEl || !seatsEl || !totalEl) return;

  var price = parseInt(priceEl.value, 10) || 0;
  var seats = parseInt(seatsEl.value, 10) || 0;
  var total = price * seats;

  totalEl.textContent = total;
  if (payAmountEl) payAmountEl.textContent = total;
}

// --- Booking page: validate and process payment ---
function confirmBooking(event) {
  if (event) event.preventDefault();

  var movieEl = document.getElementById("movieName");
  var movie = movieEl ? movieEl.textContent.trim() : "";
  var seatsEl = document.getElementById("seatCount");
  var seats = parseInt(seatsEl ? seatsEl.value : 0, 10);
  var totalEl = document.getElementById("totalAmount");
  var amount = totalEl ? totalEl.textContent : "0";

  var userName = document.getElementById("userName") ? document.getElementById("userName").value.trim() : "";
  var userEmail = document.getElementById("userEmail") ? document.getElementById("userEmail").value.trim() : "";
  var userPhone = document.getElementById("userPhone") ? document.getElementById("userPhone").value.trim() : "";
  var cardNumber = document.getElementById("cardNumber") ? document.getElementById("cardNumber").value.replace(/\s/g, "") : "";
  var cardExpiry = document.getElementById("cardExpiry") ? document.getElementById("cardExpiry").value.trim() : "";
  var cardCvv = document.getElementById("cardCvv") ? document.getElementById("cardCvv").value.trim() : "";
  var cardName = document.getElementById("cardName") ? document.getElementById("cardName").value.trim() : "";

  // Validate Movie Selection
  if (!movie || movie === "—" || movie === "No movie selected") {
    alert("❌ Please select a movie from the Home page first.");
    window.location.href = "index.html";
    return false;
  }

  // Validate Full Name
  if (!userName) {
    alert("❌ Please enter your full name.");
    return false;
  }
  if (userName.length < 3) {
    alert("❌ Full name must be at least 3 characters long.");
    return false;
  }
  if (!/^[a-zA-Z\s]+$/.test(userName)) {
    alert("❌ Full name can only contain letters and spaces.");
    return false;
  }

  // Validate Email
  if (!userEmail) {
    alert("❌ Please enter your email address.");
    return false;
  }
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(userEmail)) {
    alert("❌ Please enter a valid email address.");
    return false;
  }

  // Validate Phone Number
  if (!userPhone) {
    alert("❌ Please enter your phone number.");
    return false;
  }
  var phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(userPhone.replace(/\D/g, ""))) {
    alert("❌ Please enter a valid 10-digit phone number.");
    return false;
  }

  // Validate Seat Count
  if (!seats || seats < 1 || seats > 10) {
    alert("❌ Please select between 1 and 10 seats.");
    return false;
  }

  // Validate Card Number
  if (!cardNumber) {
    alert("❌ Please enter your card number.");
    return false;
  }
  if (!/^\d{12,15}$/.test(cardNumber)) {
    alert("❌ Please enter a valid card number (12-15 digits).");
    return false;
  }

  // Validate Card Expiry
  if (!cardExpiry) {
    alert("❌ Please enter card expiry date.");
    return false;
  }
  var expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
  if (!expiryRegex.test(cardExpiry)) {
    alert("❌ Please enter expiry date in MM/YY format.");
    return false;
  }

  // Validate Card CVV
  if (!cardCvv) {
    alert("❌ Please enter CVV.");
    return false;
  }
  if (!/^\d{3,4}$/.test(cardCvv)) {
    alert("❌ CVV must be 3 or 4 digits.");
    return false;
  }

  var bookingData = {
    movie: movie,
    seats: seats,
    amount: amount,
    userName: userName,
    userEmail: userEmail,
    userPhone: userPhone
  };
  localStorage.setItem("booking", JSON.stringify(bookingData));
  if (typeof addBooking === "function") addBooking(bookingData);

  // Show success, hide form
  var form = document.getElementById("bookingForm");
  var success = document.getElementById("bookingSuccess");

  if (form) form.classList.add("hidden");
  if (success) {
    success.classList.remove("hidden");
    var successMovie = document.getElementById("successMovie");
    var successEmail = document.getElementById("successEmail");
    if (successMovie) successMovie.textContent = movie;
    if (successEmail) successEmail.textContent = userEmail;
  }

  return false;
}

// --- Contact page ---
function submitForm() {
  alert("Form Submitted");
  var msg = document.getElementById("formMessage");
  if (msg) msg.textContent = "Thank you! We will contact you soon.";
  return false;
}

// --- Login page handlers ---
function handleLogin(event) {
  event.preventDefault();
  var email = document.getElementById("loginEmail") && document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword") && document.getElementById("loginPassword").value;
  var msgEl = document.getElementById("loginMessage");
  if (!email || !password) {
    if (msgEl) msgEl.textContent = "Please enter email and password.";
    return false;
  }
  var user = login(email, password);
  if (!user) {
    if (msgEl) msgEl.textContent = "Invalid email or password.";
    return false;
  }
  var returnUrl = window.CineSpotReturnUrl || "index.html";
  window.location.href = returnUrl;
  return false;
}

function handleRegister(event) {
  event.preventDefault();
  var name = document.getElementById("regName") && document.getElementById("regName").value.trim();
  var email = document.getElementById("regEmail") && document.getElementById("regEmail").value.trim();
  var phone = document.getElementById("regPhone") && document.getElementById("regPhone").value.trim();
  var password = document.getElementById("regPassword") && document.getElementById("regPassword").value;
  var msgEl = document.getElementById("registerMessage");
  if (!name || !email || !password) {
    if (msgEl) msgEl.textContent = "Please fill name, email and password.";
    return false;
  }
  var result = register(name, email, phone, password);
  if (result.error) {
    if (msgEl) msgEl.textContent = result.error;
    return false;
  }
  if (msgEl) msgEl.textContent = "Registered! Redirecting...";
  var returnUrl = window.CineSpotReturnUrl || "index.html";
  setTimeout(function() { window.location.href = returnUrl; }, 500);
  return false;
}

// --- Init: set movie name, hint, auth check, and auto-fill user on booking page ---
window.addEventListener("load", function () {
  if (typeof updateNavAuth === "function") updateNavAuth();

  var bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    if (typeof requireAuth === "function" && !requireAuth("booking.html")) return;
    var movie = localStorage.getItem("selectedMovie");
    var movieNameEl = document.getElementById("movieName");
    var hintEl = document.getElementById("movieHint");

    if (movie && movieNameEl) {
      movieNameEl.textContent = movie;
      if (hintEl) hintEl.innerHTML = "Selected from Home. <a href=\"index.html#movies\" id=\"movieHintLink\">Change movie</a>";
    } else {
      if (movieNameEl) movieNameEl.textContent = "No movie selected";
      if (hintEl) hintEl.innerHTML = "Select a movie from Home. <a href=\"index.html#movies\" id=\"movieHintLink\">Select movie</a>";
    }
    calculateAmount();

    var user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
    if (user) {
      var un = document.getElementById("userName");
      var ue = document.getElementById("userEmail");
      var up = document.getElementById("userPhone");
      if (un) un.value = user.name || "";
      if (ue) ue.value = user.email || "";
      if (up) up.value = user.phone || "";
    }

    bookingForm.addEventListener("submit", confirmBooking);
  } else {
    var movieNameEl = document.getElementById("movieName");
    var hintEl = document.getElementById("movieHint");
    if (movieNameEl || hintEl) {
      var movie = localStorage.getItem("selectedMovie");
      if (movie && movieNameEl) {
        movieNameEl.textContent = movie;
        if (hintEl) hintEl.innerHTML = "Selected from Home. <a href=\"index.html#movies\" id=\"movieHintLink\">Change movie</a>";
      } else {
        if (movieNameEl) movieNameEl.textContent = "No movie selected";
        if (hintEl) hintEl.innerHTML = "Select a movie from Home. <a href=\"index.html#movies\" id=\"movieHintLink\">Select movie</a>";
      }
    }
    calculateAmount();
  }
});
