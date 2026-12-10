// Show sample attendance records and let students filter the list.
function showAttendance() {
  const records = [
    { date: "2026-11-01", subject: "Mathematics", status: "present", note: "" },
    { date: "2026-11-03", subject: "Physics", status: "present", note: "" },
    { date: "2026-11-05", subject: "Computer Science", status: "late", note: "Arrived after class." },
    { date: "2026-11-08", subject: "English", status: "present", note: "" },
    { date: "2026-11-10", subject: "Mathematics", status: "absent", note: "Please follow up." },
    { date: "2026-11-12", subject: "Physics", status: "excused", note: "Medical appointment." }
  ];
  const search = document.getElementById("attendance-search");
  const statusFilter = document.getElementById("attendance-status-filter");
  const rows = document.getElementById("attendance-rows");

  function render() {
    const query = search.value.toLowerCase().trim();
    const status = statusFilter.value;
    let html = "", shown = 0, present = 0, late = 0, absent = 0, attended = 0, total = 0;
    for (let i = 0; i < records.length; i++) {
      const record = records[i];
      if (record.status !== "excused") {
        total++;
        if (record.status === "present" || record.status === "late") attended++;
      }
      if (record.status === "present") present++;
      if (record.status === "late") late++;
      if (record.status === "absent") absent++;
      if (query && record.subject.toLowerCase().indexOf(query) === -1) continue;
      if (status !== "all" && record.status !== status) continue;
      shown++;
      html += "<tr><td>" + record.date + "</td><td>" + record.subject +
        '</td><td><span class="status-pill status-' + record.status + '">' + record.status +
        "</span></td><td>" + (record.note || "—") + "</td></tr>";
    }
    rows.innerHTML = html;
    const percentage = total ? Math.round(attended / total * 100) : 0;
    document.getElementById("overall-attendance").textContent = percentage + "%";
    document.getElementById("attended-count").textContent = present + late;
    document.getElementById("missed-count").textContent = absent;
    document.getElementById("late-count").textContent = late;
    document.getElementById("attendance-result-count").textContent = shown + " records";
    document.getElementById("ring-percentage").textContent = percentage + "%";
    document.getElementById("attendance-ring").style.background =
      "conic-gradient(var(--icon-attendance) " + percentage + "%, #eeeafb " + percentage + "%)";
    document.getElementById("attendance-ring").setAttribute("aria-label", "Overall attendance " + percentage + " percent");
    document.getElementById("present-legend").textContent = present;
    document.getElementById("absent-legend").textContent = absent;
    document.getElementById("late-legend").textContent = late;
    const requirementMessage = document.getElementById("requirement-message");
    requirementMessage.textContent = percentage >= 75
      ? "You are meeting the 75% attendance requirement."
      : "Attendance is below the 75% requirement.";
    requirementMessage.classList.toggle("below-requirement", percentage < 75);
  }

  search.addEventListener("input", render);
  statusFilter.addEventListener("change", render);
  document.getElementById("export-attendance").addEventListener("click", function () {
    window.GradeUP.toast("Attendance export is ready.");
  });
  render();
}
showAttendance();
