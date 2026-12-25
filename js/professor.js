
function showProfessorPage() {
  const app = window.GradeUP;
  const page = document.body.getAttribute("data-prof-page");
  const today = app.dateKey(new Date());
  const classes = app.readStorage("gradeup.professor.classes.v1", [
    {
      id: "c1",
      name: "Mathematics - Semester 1",
      subject: "Mathematics",
      room: "Room 204",
      year: "2026-27"
    },
    {
      id: "c2",
      name: "Physics - Semester 1",
      subject: "Physics",
      room: "Science Lab 2",
      year: "2026-27"
    }
  ]);
  const students = app.readStorage("gradeup.professor.students.v1", [
    { id: "s1", name: "Arta Hoxha", email: "arta.hoxha@student.uni-pr.edu", classId: "c1", score: 92 },
    {
      id: "s2",
      name: "Dardan Hoxha",
      email: "dardan.hoxha@student.uni-pr.edu",
      classId: "c1",
      score: 89
    },
    {
      id: "s3",
      name: "Lira Mehmeti",
      email: "lira.mehmeti@student.uni-pr.edu",
      classId: "c2",
      score: 91
    }
  ]);
  const assignments = app.readStorage("gradeup.professor.assignments.v1", [
    { id: "a1", title: "Linear equations practice", classId: "c1", due: today, status: "Open" },
    { id: "a2", title: "Motion lab report", classId: "c2", due: today, status: "Open" }
  ]);
  const grades = app.readStorage("gradeup.professor.grades.v1", [
    { id: "g1", studentName: "Arta Hoxha", classId: "c1", subject: "Mathematics", score: 92 },
    { id: "g2", studentName: "Dardan Hoxha", classId: "c1", subject: "Mathematics", score: 89 }
  ]);
  const attendance = app.readStorage("gradeup.professor.attendance.v1", []);

  function get(id) {
    return document.getElementById(id);
  }
  function className(id) {
    for (let i = 0; i < classes.length; i++) {
      if (classes[i].id === id) return classes[i].name;
    }
    return "Unassigned";
  }
  
  const link = document.querySelector('[data-nav="' + page + '"]');
  if (link) link.classList.add("is-active");

  if (page === "dashboard") {
    get("prof-total-classes").textContent = classes.length;
    get("prof-total-students").textContent = students.length;
    get("prof-pending-review").textContent = assignments.length;
    let html = "";
    for (let i = 0; i < classes.length; i++) {
      html += '<a class="prof-class-item" href="professor-classes.html">' +
        app.escapeHTML(classes[i].name) + "</a>";
    }
    get("dashboard-classes").innerHTML = html;
  }

  if (page === "classes") {
    let html = "";
    for (let i = 0; i < classes.length; i++) {
      html += '<article class="class-card"><h2>' + app.escapeHTML(classes[i].name) +
        "</h2><p>" + app.escapeHTML(classes[i].subject) + " · " +
        app.escapeHTML(classes[i].room) + "</p></article>";
    }
    get("class-list").innerHTML = html;
    get("class-total").textContent = classes.length;
    get("class-students").textContent = students.length;
  }

  if (page === "students") {
    let html = "";
    for (let i = 0; i < students.length; i++) {
      html += "<tr><td>" + app.escapeHTML(students[i].name) + "</td><td>" +
        app.escapeHTML(className(students[i].classId)) + "</td><td>" +
        students[i].score + "%</td></tr>";
    }
    get("students-table-body").innerHTML = html;
  }

  if (page === "assignments") {
    let html = "";
    for (let i = 0; i < assignments.length; i++) {
      html += "<tr><td>" + app.escapeHTML(assignments[i].title) + "</td><td>" +
        app.escapeHTML(className(assignments[i].classId)) + "</td><td>" +
        app.formatDate(assignments[i].due) + "</td><td>" + assignments[i].status + "</td></tr>";
    }
    get("assignments-table-body").innerHTML = html;
    get("assignment-total").textContent = assignments.length;
    get("assignment-open").textContent = assignments.length;
    get("assignments-empty").classList.toggle("d-none", assignments.length > 0);
  }

  if (page === "grades") {
    let html = "", total = 0;
    for (let i = 0; i < grades.length; i++) {
      total += Number(grades[i].score);
      html += "<tr><td>" + app.escapeHTML(grades[i].studentName) + "</td><td>" +
        app.escapeHTML(grades[i].subject) + "</td><td>" + grades[i].score + "%</td></tr>";
    }
    get("grades-table-body").innerHTML = html;
    get("grade-assessments").textContent = grades.length;
    get("grade-class-average").textContent = grades.length ? (total / grades.length).toFixed(1) + "%" : "—";
    get("grades-empty").classList.toggle("d-none", grades.length > 0);
  }

  if (page === "attendance") {
    let html = "", present = 0, dates = [];
    for (let i = 0; i < attendance.length; i++) {
      const record = attendance[i];
      if (record.status === "Present" || record.status === "Late") present++;
      if (dates.indexOf(record.date) === -1) dates.push(record.date);
      html += "<tr><td>" + app.formatDate(record.date) + "</td><td>" +
        app.escapeHTML(record.studentName) + "</td><td>" + app.escapeHTML(record.status) + "</td></tr>";
    }
    get("attendance-history-body").innerHTML = html;
    get("attendance-present").textContent = present;
    get("attendance-absent").textContent = attendance.length - present;
    get("attendance-rate").textContent = attendance.length ? Math.round(present / attendance.length * 100) + "%" : "—";
    get("attendance-sessions").textContent = dates.length;
  }

  if (page === "calendar") {
    const eventsKey = "gradeup.professor.events.v1";
    let events = app.readStorage(eventsKey, []);
    let month = new Date();

    function showMonth() {
      const first = new Date(month.getFullYear(), month.getMonth(), 1);
      const start = new Date(first);
      start.setDate(1 - first.getDay());
      get("calendar-month-label").textContent = month.toLocaleDateString("en", { month: "long", year: "numeric" });
      const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      let html = "";
      for (let i = 0; i < weekdays.length; i++) {
        html += '<div class="calendar-weekday">' + weekdays[i] + "</div>";
      }
      for (let i = 0; i < 42; i++) {
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        const dateKey = app.dateKey(date);
        let classes = "calendar-day";
        if (date.getMonth() !== month.getMonth()) classes += " muted";
        if (dateKey === today) classes += " today";
        html += '<div class="' + classes + '" data-date="' + dateKey +
          '"><span class="calendar-day-number">' + date.getDate() + "</span>";
        for (let j = 0; j < events.length; j++) {
          if (events[j].date === dateKey) {
            html += '<span class="calendar-event-chip type-' + app.escapeHTML(events[j].type).toLowerCase() +
              '">' + app.escapeHTML(events[j].title) + "</span>";
          }
        }
        html += "</div>";
      }
      get("calendar-grid").innerHTML = html;
    }

    function showAgenda() {
      let html = "";
      for (let i = 0; i < events.length; i++) {
        const item = events[i];
        if (item.date < today) continue;
        let details = item.type;
        if (item.classId) details += " · " + className(item.classId);
        if (item.location) details += " · " + item.location;
        if (item.notes) details += " · " + item.notes;
        html += '<div class="agenda-event"><time>' +
          app.formatDate(item.date, { month: "short", day: "numeric" }) + "<br>" +
          app.escapeHTML(item.time) + "</time><div><strong>" + app.escapeHTML(item.title) +
          "</strong><small>" + app.escapeHTML(details) +
          '</small></div><button type="button" data-delete-event="' + item.id + '">Delete</button></div>';
      }
      get("calendar-agenda").innerHTML = html || '<p class="calendar-empty">No upcoming events.</p>';
    }

    function saveEvents() {
      events.sort(function (a, b) {
        return (a.date + a.time).localeCompare(b.date + b.time);
      });
      const saved = app.writeStorage(eventsKey, events);
      showMonth();
      showAgenda();
      return saved;
    }

    for (let i = 0; i < classes.length; i++) {
      const option = document.createElement("option");
      option.value = classes[i].id;
      option.textContent = classes[i].name;
      get("event-class").appendChild(option);
    }

    get("create-event-button").addEventListener("click", function () {
      get("event-form").reset();
      get("event-date").value = today;
      get("event-error").textContent = "";
      get("event-dialog").showModal();
    });

    get("event-form").addEventListener("submit", function (event) {
      event.preventDefault();
      const title = get("event-title").value.trim();
      if (title === "") {
        get("event-error").textContent = "Write a title for the event.";
        return;
      }
      events.push({
        id: "event-" + Date.now(), title: title,
        type: get("event-type").value, classId: get("event-class").value,
        date: get("event-date").value, time: get("event-time").value,
        location: get("event-location").value.trim(), notes: get("event-notes").value.trim()
      });
      month = app.parseDate(get("event-date").value);
      get("event-dialog").close();
      if (saveEvents()) app.toast("Event saved.");
    });

    get("calendar-agenda").addEventListener("click", function (event) {
      const id = event.target.getAttribute("data-delete-event");
      if (!id || !confirm("Delete this event?")) return;
      for (let i = 0; i < events.length; i++) {
        if (events[i].id === id) {
          events.splice(i, 1);
          break;
        }
      }
      saveEvents();
    });

    get("calendar-today").addEventListener("click", function () {
      month = new Date();
      showMonth();
      document.querySelector(".calendar-day.today").scrollIntoView({ behavior: "smooth", block: "center" });
      app.toast("Showing today, " + app.formatDate(today) + ".");
    });
    get("calendar-prev").addEventListener("click", function () {
      month = new Date(month.getFullYear(), month.getMonth() - 1, 1);
      showMonth();
    });
    get("calendar-next").addEventListener("click", function () {
      month = new Date(month.getFullYear(), month.getMonth() + 1, 1);
      showMonth();
    });
    showMonth();
    showAgenda();
  }

  if (page === "profile") {
    const profile = app.readObject("gradeup.professor.profile.v1", {
      name: "Prof. Arta Kelmendi", title: "Professor - Mathematics",
      email: "professor@uni-pr.edu", phone: "+1 (555) 218-4600",
      office: "Faculty Building - Room 204"
    });
    get("profile-display-name").textContent = profile.name;
    get("profile-display-title").textContent = profile.title;
    get("profile-display-email").textContent = profile.email;
    get("profile-display-phone").textContent = profile.phone;
    get("profile-display-office").textContent = profile.office;
  }
}
showProfessorPage();
