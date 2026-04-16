function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  const firstInput = modal.querySelector("input");
  if (firstInput) firstInput.focus();
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  resetModalPasswordState(modal);
  refreshBodyModalState();
}

function refreshBodyModalState() {
  const hasOpenModal = document.querySelector(".modal.is-open");
  document.body.classList.toggle("modal-open", Boolean(hasOpenModal));
}

function openLogin() {
  openModal("loginModal");
}

function closeLogin() {
  closeModal("loginModal");
}

function openRegister() {
  openModal("registerModal");
}

function closeRegister() {
  closeModal("registerModal");
}

function switchToRegister() {
  closeLogin();
  openRegister();
}

function togglePassword(id, button) {
  let input = document.getElementById(id);
  if (!input) return;
  const isPassword = input.type === "password";
  input.type = isPassword ? "text" : "password";
  if (button) {
    button.textContent = isPassword ? "Hide" : "Show";
    button.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  }
}

function registerUser() {
  let email = document.getElementById("regEmail").value;
  let pass = document.getElementById("regPass").value;
  let confirm = document.getElementById("regConfirm").value;

  let gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  if (!gmailPattern.test(email)) {
    alert("Email must be a valid Gmail account (@gmail.com only)");
    return;
  }

  let passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  if (!passwordPattern.test(pass)) {
    alert("Password must be at least 8 characters and contain letters and numbers.");
    return;
  }

  if (pass !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  let user = {
    email: email,
    password: pass
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Registered successfully!");
  closeRegister();
}

function loginUser() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPass").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if (user && email === user.email && pass === user.password) {
    alert("Login success!");
    localStorage.setItem("isLoggedIn", "true");
    closeLogin();
    window.location.href = "selection.html";
  } else {
    alert("Invalid login!");
  }
}

function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
}

function syncAuthButtons() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (!loginBtn || !registerBtn || !logoutBtn) return;

  loginBtn.style.display = isLoggedIn ? "none" : "inline-block";
  registerBtn.style.display = isLoggedIn ? "none" : "inline-block";
  logoutBtn.style.display = isLoggedIn ? "inline-block" : "none";
}

function resetModalPasswordState(modal) {
  const loginPass = modal.querySelector("#loginPass");
  const regPass = modal.querySelector("#regPass");
  const regConfirm = modal.querySelector("#regConfirm");

  [loginPass, regPass, regConfirm].forEach((input) => {
    if (input) input.type = "password";
  });
  const toggles = modal.querySelectorAll(".pw-toggle");
  toggles.forEach((toggle) => {
    toggle.textContent = "Show";
    toggle.setAttribute("aria-label", "Show password");
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeLogin();
    closeRegister();
  }
});

document.addEventListener("click", function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.classList.remove("is-open");
    event.target.setAttribute("aria-hidden", "true");
    resetModalPasswordState(event.target);
    refreshBodyModalState();
  }
});

document.addEventListener("DOMContentLoaded", syncAuthButtons);
