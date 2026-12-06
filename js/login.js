const roles = {
  student: {
    domain: "@student.uni-pr.edu",
    title: "Student Login"
  },
  teacher: {
    domain: "@uni-pr.edu",
    title: "Professor Login"
  }
};

const studentCard = document.querySelector("#student-card");
const teacherCard = document.querySelector("#teacher-card");
const loginForm = document.querySelector("#login-form");
const formTitle = document.querySelector("#form-title");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const formMessage = document.querySelector("#form-message");
const forgotLink = document.querySelector("#forgot-link");
const backLink = document.querySelector("#back-link");
const resetForm = document.querySelector("#reset-form");
const resetEmail = document.querySelector("#reset-email");
const resetMessage = document.querySelector("#reset-message");

let selectedRole = "";

function selectRole(role) {
  selectedRole = role;

  emailInput.value = roles[role].domain;

  formTitle.textContent = roles[role].title;

  if (role === "student") {
    studentCard.classList.add("selected");
    teacherCard.classList.remove("selected");
  } else {
    teacherCard.classList.add("selected");
    studentCard.classList.remove("selected");
  }

  loginForm.style.display = "block";
  resetForm.style.display = "none";
  showMessage("", "");
  emailInput.focus();
}

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.classList.remove("error", "success");
  if (type !== "") {
    formMessage.classList.add(type);
  }
}

studentCard.addEventListener("click", function () {
  selectRole("student");
});

teacherCard.addEventListener("click", function () {
  selectRole("teacher");
});



emailInput.addEventListener("focus", function () {
  setTimeout(function () {
    const atPosition = emailInput.value.indexOf("@");
    if (atPosition !== -1) {
      emailInput.setSelectionRange(atPosition, atPosition);
    }
  }, 0);
});

resetEmail.addEventListener("focus", function () {
  setTimeout(function () {
    const atPosition = resetEmail.value.indexOf("@");
    if (atPosition !== -1) {
      resetEmail.setSelectionRange(atPosition, atPosition);
    }
  }, 0);
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const domain = roles[selectedRole].domain;
  const email = emailInput.value.trim().toLowerCase();
  const username = email.split("@")[0];

  if (username === "") {
    showMessage("Please write your username before " + domain + ".", "error");
  } else if (email !== username + domain) {
    showMessage("Your email must end with " + domain + ".", "error");
  } else if (passwordInput.value.length < 8) {
    showMessage("Password must be at least 8 characters.", "error");
  } else {
    showMessage("Welcome, " + username + "! Logging you in...", "success");
  }
});

forgotLink.addEventListener("click", function (event) {
  event.preventDefault();              
  loginForm.style.display = "none";
  resetForm.style.display = "block";
  resetEmail.value = emailInput.value;   
  resetMessage.textContent = "";
  resetEmail.focus();
});

backLink.addEventListener("click", function (event) {
  event.preventDefault();
  resetForm.style.display = "none";
  loginForm.style.display = "block";
  emailInput.value = roles[selectedRole].domain;
  emailInput.focus();
});

resetForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const domain = roles[selectedRole].domain;
  const email = resetEmail.value.trim().toLowerCase();
  const username = email.split("@")[0];

  resetMessage.classList.remove("error", "success");

  if (username === "" || email !== username + domain) {
    resetMessage.textContent = "Please write a valid email that ends with " + domain + ".";
    resetMessage.classList.add("error");
  }
  else {
    resetMessage.textContent = "We sent a reset link to " + email + ". Check your inbox.";
    resetMessage.classList.add("success");
  }
});
