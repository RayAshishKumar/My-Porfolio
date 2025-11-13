document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const gender = document.getElementById("gender").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const password = document.getElementById("passwd").value.trim();
  const confirmPassword = document.getElementById("cpasswd").value.trim();
  const errorMessage = document.getElementById("error-message");

  // Password match check
  if (password !== confirmPassword) {
    errorMessage.style.color = "red";
    errorMessage.textContent = "Passwords do not match!";
    return;
  }

  // Check that all fields are filled
  if (!name || !age || !gender || !contact || !password || !confirmPassword) {
    errorMessage.style.color = "red";
    errorMessage.textContent = "Please fill in all fields.";
    return;
  }

  // Age validation
  if (age < 18) {
    errorMessage.style.color = "red";
    errorMessage.textContent = "You must be at least 18 years old.";
    return;
  }

  // Password strength check
  if (password.length < 6) {
    errorMessage.style.color = "red";
    errorMessage.textContent = "Password should be at least 6 characters long.";
    return;
  }

  // Success!
  errorMessage.style.color = "green";
  errorMessage.textContent = "Registration Successful!";
  this.reset();
});
