// GradeUP — Login page (login.html) — Person 5
// 1. The user picks a role (Student / Teacher).
// 2. The form appears and the email field is pre-filled with the right domain.
// 3. On submit we check the email and password and show a message.

// The email domain and form title for each role
const roles = {
  student: {
    domain: "@student.uni-pr.edu",
    title: "Student Login"
  },
  teacher: {
    domain: "@uni-pr.edu",
    title: "Teacher Login"
  }
};

const studentCard = document.querySelector("#student-card");
const teacherCard = document.querySelector("#teacher-card");
const loginForm = document.querySelector("#login-form");
const formTitle = document.querySelector("#form-title");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const formMessage = document.querySelector("#form-message");

let selectedRole = "";

function selectRole(role) {
  selectedRole = role;

  // Keep what the user already typed before "@", then add the domain of the new role
  const username = emailInput.value.split("@")[0];
  emailInput.value = username + roles[role].domain;

  formTitle.textContent = roles[role].title;

  // Highlight only the selected card
  if (role === "student") {
    studentCard.classList.add("selected");
    teacherCard.classList.remove("selected");
  } else {
    teacherCard.classList.add("selected");
    studentCard.classList.remove("selected");
  }

  loginForm.style.display = "block";
  showMessage("", "");
  emailInput.focus();
}

// type = "error", "success" or "" (no message)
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

// When the email field gets focus, put the cursor right before "@",
// so the user types the username and the domain stays as it is.
// setTimeout waits until the browser has finished placing the cursor itself.
emailInput.addEventListener("focus", function () {
  setTimeout(function () {
    const atPosition = emailInput.value.indexOf("@");
    if (atPosition !== -1) {
      emailInput.setSelectionRange(atPosition, atPosition);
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
