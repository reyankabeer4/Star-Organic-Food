const toggleBtn = document.getElementById("toggleBtn");
const formTitle = document.getElementById("formTitle");
const nameField = document.getElementById("nameField");

let isSignup = false;

toggleBtn.addEventListener("click", () => {
  isSignup = !isSignup;

  if (isSignup) {
    formTitle.textContent = "Sign Up";
    nameField.hidden = false;
    toggleBtn.textContent = "Sign In";
  } else {
    formTitle.textContent = "Sign In";
    nameField.hidden = true;
    toggleBtn.textContent = "Sign Up";
  }
});
