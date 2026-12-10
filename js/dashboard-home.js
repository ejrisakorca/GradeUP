// Show the number of unfinished assignments and their due dates.
function showDashboardHome() {
  const app = window.GradeUP;
  const box = document.querySelector("[data-dashboard-assignments]");
  if (!box) return;

  const today = new Date();
  const todayKey = app.dateKey(today);
  const assignments = app.readStorage("gradeup.assignments.v1", app.createSampleAssignments());
  let openCount = 0;
  let html = "";

  for (let i = 0; i < assignments.length; i++) {
    const item = assignments[i];
    if (item.status !== "completed") openCount++;
    if (item.status === "completed" || item.due < todayKey) continue;
    const date = new Date(item.due + "T12:00:00");
    html += '<div class="deadline-item"><span class="deadline-date">' + date.getDate() +
      "<small>" + date.toLocaleString("en", { month: "short" }).toUpperCase() +
      "</small></span><div><strong>" + app.escapeHTML(item.title) + "</strong><small>" +
      app.escapeHTML(item.subject) + '</small></div><span class="status-pill status-pending">Pending</span></div>';
  }

  box.textContent = openCount;
  const list = document.getElementById("upcoming-deadlines");
  if (list) list.innerHTML = html || '<p class="deadlines-empty">No upcoming deadlines.</p>';
}
showDashboardHome();
