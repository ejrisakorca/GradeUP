function showProfessorSettings() {
  const app = window.GradeUP;
  const key = "gradeup.professor.settings.v1";
  const dataKeys = [
    "gradeup.professor.profile.v1", "gradeup.professor.classes.v1",
    "gradeup.professor.students.v1", "gradeup.professor.assignments.v1",
    "gradeup.professor.grades.v1", "gradeup.professor.attendance.v1",
    "gradeup.professor.events.v1", key
  ];
  const settings = app.readStorage(key, { startPage: "professor-dashboard.html" });
  const startPage = document.getElementById("settings-start-page");

  startPage.value = settings.startPage;
  startPage.addEventListener("change", function () {
    settings.startPage = startPage.value;
    if (app.writeStorage(key, settings)) app.toast("Settings saved.");
  });

  document.getElementById("download-data").addEventListener("click", function () {
    const data = {};
    for (let i = 0; i < dataKeys.length; i++) {
      data[dataKeys[i]] = JSON.parse(localStorage.getItem(dataKeys[i]));
    }
    const file = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "gradeup-professor-data.json";
    link.click();
    URL.revokeObjectURL(link.href);
  });

  document.getElementById("reset-data").addEventListener("click", function () {
    if (!confirm("Delete your saved changes and restore the demo data?")) return;
    for (let i = 0; i < dataKeys.length; i++) localStorage.removeItem(dataKeys[i]);
    window.location.reload();
  });
}
showProfessorSettings();
