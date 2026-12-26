function startLogin() {
  const roles = {
    student: { domain: "@student.uni-pr.edu", title: "Student Login", page: "dashboard.html" },
    teacher: { domain: "@uni-pr.edu", title: "Professor Login", page: "professor-dashboard.html" }
  };
  const studentCard = document.querySelector("#student-card");
  const teacherCard = document.querySelector("#teacher-card");
  const loginForm = document.querySelector("#login-form");
  const email = document.querySelector("#email");
  const password = document.querySelector("#password");
  const message = document.querySelector("#form-message");
  const resetForm = document.querySelector("#reset-form");
  const resetEmail = document.querySelector("#reset-email");
  const resetMessage = document.querySelector("#reset-message");
  const backHome = document.querySelector(".back-home");
  const params = new URLSearchParams(window.location.search);
  let selectedRole = "";

  function showMessage(element, text, type) {
    element.textContent = text;
    element.classList.remove("error", "success");
    if (type) element.classList.add(type);
  }
  function chooseRole(role) {
    selectedRole = role;
    const details = roles[role];
    studentCard.classList.toggle("selected", role === "student");
    teacherCard.classList.toggle("selected", role === "teacher");
    document.getElementById("form-title").textContent = details.title;
    email.value = role === "student" ? "student" + details.domain : "professor" + details.domain;
    loginForm.style.display = "block";
    resetForm.style.display = "none";
    showMessage(message, "", "");
    password.focus();
  }

  studentCard.addEventListener("click", function () {
    chooseRole("student");
  });
  teacherCard.addEventListener("click", function () {
    chooseRole("teacher");
  });
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!selectedRole) {
      showMessage(message, "Choose a role first.", "error");
      return;
    }
    if (!this.reportValidity()) return;
    const details = roles[selectedRole];
    const address = email.value.trim().toLowerCase();
    if (address.indexOf(details.domain) !== address.length - details.domain.length) {
      showMessage(message, "Use an email ending in " + details.domain, "error");
      return;
    }
    if (password.value.length < 8) {
      showMessage(message, "Password must have at least 8 characters.", "error");
      return;
    }
    showMessage(message, "Demo login successful.", "success");
    const base = window.location.pathname.includes("/pages/") ? "../" : "";
       let page = details.page;
    const settingsKey = selectedRole === "student" ? "gradeup.settings.v1" : "gradeup.professor.settings.v1";
    const settings = JSON.parse(localStorage.getItem(settingsKey) || "{}");
    if (settings.startPage) page = settings.startPage;

    const next = params.get("next");
    const nextPages = {
      student: ["calendar", "assignments", "grades", "attendance", "profile", "timer", "study-materials"],
      teacher: ["calendar", "assignments", "grades", "attendance", "profile", "classes", "students", "announcements"]
    };
    if (nextPages[selectedRole].includes(next)) {
      page = (selectedRole === "teacher" ? "professor-" : "") + next + ".html";
    }
    window.location.href = base + page;
  });
  document.querySelector("#forgot-link").addEventListener("click", function (event) {
    event.preventDefault();
    if (!selectedRole) {
      showMessage(message, "Choose a role first.", "error");
      return;
    }
    loginForm.style.display = "none";
    resetForm.style.display = "block";
    resetEmail.value = email.value;
    showMessage(resetMessage, "", "");
  });
  document.querySelector("#back-link").addEventListener("click", function (event) {
    event.preventDefault();
    resetForm.style.display = "none";
    loginForm.style.display = "block";
  });
  resetForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!this.reportValidity()) return;
    const details = roles[selectedRole];
    if (!details || resetEmail.value.toLowerCase().indexOf(details.domain) !==
      resetEmail.value.length - details.domain.length) {
      showMessage(resetMessage, "Enter a valid email for your role.", "error");
      return;
    }
    showMessage(resetMessage, "Contact your school to reset your password.", "success");
  });

  const role = params.get("role");
  if (role === "student" || role === "teacher") chooseRole(role);

  if (window.location.search.indexOf("from=why-gradeup") !== -1) {
    backHome.href = "why-gradeup.html";
    backHome.setAttribute("aria-label", "Back to Why GradeUP");
    backHome.setAttribute("title", "Back to Why GradeUP");
  }
}
startLogin();
