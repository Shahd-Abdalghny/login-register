const registerForm = document.getElementById("registerForm");
const errorMessage = document.getElementById("error-message");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirm-password").value.trim();

  if (!name || !email || !password || !confirmPassword) {
    errorMessage.style.display = "block";
    errorMessage.textContent = "Please fill in all fields.";
    return;
  }

  if (password !== confirmPassword) {
    errorMessage.style.display = "block";
    errorMessage.textContent = "Passwords do not match.";
    return;
  }

  errorMessage.style.display = "none";
  alert("Registration successful!");
  registerForm.reset();
  window.location.href = "login.html";
});

// ------------------- login.html ------------------ //
const loginForm = document.getElementById("loginForm");
// const errorMessage = document.getElementById("error-message");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    errorMessage.style.display = "block";
    errorMessage.textContent = "Please fill in all fields.";
    return;
  }

  errorMessage.style.display = "none";
  alert("Login successful!");
  loginForm.reset();
});