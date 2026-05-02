function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let error = document.getElementById("error");

  error.innerText = "";

  if (name === "") {
    error.innerText = "Name required";
    return false;
  }

  if (!email.includes("@")) {
    error.innerText = "Enter valid email";
    return false;
  }

  if (password.length < 6) {
    error.innerText = "Password must be 6+ characters";
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}