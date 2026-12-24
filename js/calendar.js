function showCalendar() {
  const app = window.GradeUP;
  const key = "gradeup.calendar.v1";
  const today = new Date();
  const todayKey = app.dateKey(today);
  let events = app.readStorage(key, [
    {
      id: "math",
      title: "Mathematics lecture",
      type: "class",
      date: todayKey,
      start: "10:00",
      end: "11:15",
      location: "Room 204",
      description: ""
    },
    {
      id: "physics",
      title: "Physics lecture",
      type: "class",
      date: app.dateKey(new Date(today.getTime() + 86400000)),
      start: "09:00",
      end: "10:15",
      location: "Science Hall",
      description: ""
    }
  ]);
  let month = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedDate = todayKey;

  function get(id) {
    return document.getElementById(id);
  }
  function renderAgenda() {
    let html = "";
    get("selected-day-label").textContent = app.formatDate(selectedDate, {
      weekday: "long", month: "long", day: "numeric", year: "numeric"
    });
    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      if (event.date !== selectedDate) continue;
      html += '<article class="agenda-event"><strong>' + app.escapeHTML(event.title) +
        "</strong><p>" + app.escapeHTML(event.start) + "–" + app.escapeHTML(event.end) +
        " · " + app.escapeHTML(event.location) + "</p><button data-delete=" + event.id +
        ' type="button">Delete</button></article>';
    }
    get("selected-events").innerHTML = html || "<p>No events scheduled.</p>";
  }
  function render() {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const start = new Date(first);
    start.setDate(1 - first.getDay());
    get("calendar-month-label").textContent = month.toLocaleDateString("en", {
      month: "long", year: "numeric"
    });
    get("calendar-weekdays").innerHTML =
      "<span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span>" +
      "<span>Thu</span><span>Fri</span><span>Sat</span>";
    const viewButtons = document.querySelectorAll("[data-calendar-view]");
    for (let i = 0; i < viewButtons.length; i++) {
      viewButtons[i].hidden = viewButtons[i].getAttribute("data-calendar-view") !== "month";
    }
    let html = "";
    for (let i = 0; i < 42; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      const dateKey = app.dateKey(date);
      let classes = "calendar-cell";
      if (date.getMonth() !== month.getMonth()) classes += " is-muted";
      if (dateKey === todayKey) classes += " is-today";
      if (dateKey === selectedDate) classes += " is-selected";
      html += '<button class="' + classes + '" data-date="' + dateKey +
        '" type="button"><span class="calendar-date">' + date.getDate() + "</span>";
      for (let j = 0; j < events.length; j++) {
        if (events[j].date === dateKey) {
          html += '<span class="calendar-event event-' + app.escapeHTML(events[j].type) + '">' +
            app.escapeHTML(events[j].title) + "</span>";
        }
      }
      html += "</button>";
    }
    get("calendar-grid").innerHTML = html;
    renderAgenda();
    renderSummary();
  }
  function renderSummary() {
    let classes = 0, upcoming = 0, deadlines = 0, exams = 0;
    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      if (event.date === todayKey && event.type === "class") classes++;
      if (event.date >= todayKey && event.date <= app.dateKey(new Date(today.getTime() + 7 * 86400000))) {
        upcoming++;
        if (event.type === "assignment") deadlines++;
      }
      if (event.type === "exam" && event.date.slice(0, 7) === app.dateKey(month).slice(0, 7)) exams++;
    }
    get("summary-classes").textContent = classes;
    get("summary-upcoming").textContent = upcoming;
    get("summary-deadlines").textContent = deadlines;
    get("summary-exams").textContent = exams;
  }

  get("previous-month").addEventListener("click", function () {
    month = new Date(month.getFullYear(), month.getMonth() - 1, 1);
    render();
  });
  get("next-month").addEventListener("click", function () {
    month = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    render();
  });
  get("calendar-today").addEventListener("click", function () {
    month = new Date(today.getFullYear(), today.getMonth(), 1);
    selectedDate = todayKey;
    render();
    get("calendar-grid").scrollIntoView({ behavior: "smooth", block: "center" });
    app.toast("Showing today, " + app.formatDate(todayKey) + ".");
  });
  get("calendar-grid").addEventListener("click", function (event) {
    let button = event.target;
    if (!button.getAttribute("data-date")) button = button.parentElement;
    if (!button) return;
    const dateValue = button.getAttribute("data-date");
    if (!dateValue) return;
    selectedDate = dateValue;
    const date = app.parseDate(selectedDate);
    month = new Date(date.getFullYear(), date.getMonth(), 1);
    render();
  });
  get("add-event-button").addEventListener("click", function () {
    get("event-form").reset();
    get("event-id").value = "";
    get("event-date").value = selectedDate;
    get("event-dialog").showModal();
  });
  get("selected-events").addEventListener("click", function (event) {
    const id = event.target.getAttribute("data-delete");
    if (!id || !confirm("Delete this event?")) return;
    for (let i = 0; i < events.length; i++) {
      if (events[i].id === id) events.splice(i, 1);
    }
    app.writeStorage(key, events);
    render();
  });
  get("event-form").addEventListener("submit", function (event) {
    event.preventDefault();
    if (!this.reportValidity()) return;
    const start = get("event-start").value;
    const end = get("event-end").value;
    if (end <= start) {
      get("event-error").textContent = "End time must follow start time.";
      return;
    }
    events.push({
      id: "event-" + Date.now(), title: get("event-title").value.trim(),
      type: get("event-type").value, date: get("event-date").value,
      start: start, end: end, location: get("event-location").value.trim(),
      description: get("event-description").value.trim()
    });
    app.writeStorage(key, events);
    selectedDate = get("event-date").value;
    const date = app.parseDate(selectedDate);
    month = new Date(date.getFullYear(), date.getMonth(), 1);
    get("event-dialog").close();
    render();
  });
  render();
}
showCalendar();
