export const studentPortal = {
  caption: "STUDENT PORTAL",
  navLabel: "Main navigation",
  footer: "GradeUP student portal",
  name: "Era Krasniqi",
  initials: "EK",
  role: "Student",
  account: "Student account",
  profile: "/profile",
  settings: "/settings",
  links: [
    { to: "/dashboard", label: "Dashboard", icon: "bi bi-grid-1x2-fill" },
    { to: "/calendar", label: "Calendar", icon: "bi bi-calendar3" },
    { to: "/assignments", label: "Assignments", icon: "bi bi-journal-check" },
    { to: "/grades", label: "Grades", icon: "bi bi-bar-chart-line" },
    { to: "/exams", label: "Exams", icon: "bi bi-pencil-square" },
    { to: "/attendance", label: "Attendance", icon: "bi bi-check2-circle" },
    { to: "/timer", label: "Study Timer", icon: "bi bi-stopwatch" },
    { to: "/study-materials", label: "Study Materials", icon: "bi bi-book-half" },
    { to: "/scholarships", label: "Scholarships", icon: "bi bi-mortarboard" }
  ]
};

export const professorPortal = {
  caption: "PROFESSOR PORTAL",
  navLabel: "Professor navigation",
  footer: "GradeUP professor portal",
  name: "Prof. Arta Kelmendi",
  initials: "PA",
  role: "Professor",
  account: "Professor",
  profile: "/professor/profile",
  settings: "/professor/settings",
  links: [
    { to: "/professor/dashboard", label: "Dashboard", icon: "bi bi-grid-1x2-fill" },
    { to: "/professor/classes", label: "My Classes", icon: "bi bi-easel" },
    { to: "/professor/students", label: "Students", icon: "bi bi-people" },
    { to: "/professor/assignments", label: "Assignments", icon: "bi bi-journal-check" },
    { to: "/professor/grades", label: "Grades", icon: "bi bi-bar-chart-line" },
    { to: "/professor/attendance", label: "Attendance", icon: "bi bi-check2-circle" },
    { to: "/professor/calendar", label: "Calendar", icon: "bi bi-calendar3" },
    { to: "/professor/announcements", label: "Announcements", icon: "bi bi-megaphone" }
  ]
};