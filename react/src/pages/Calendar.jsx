import { useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import MonthGrid from "../components/MonthGrid.jsx";
import EventForm from "../components/EventForm.jsx";
import Toast from "../components/Toast.jsx";
import { dateKey, readStorage, writeStorage } from "../utils/storage.js";
import { formatDate } from "../utils/dates.js";
import "../css/calendar.css";

const calendarKey = "gradeup.calendar.v1";

const legend = [
  { type: "class", label: "Classes" },
  { type: "assignment", label: "Assignments" },
  { type: "exam", label: "Exams" },
  { type: "meeting", label: "Meetings" },
  { type: "personal", label: "Personal" }
];

function day(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return dateKey(date);
}

const today = day(0);
const weekEnd = day(7);

const sampleEvents = [
  {
    id: "math",
    title: "Mathematics lecture",
    type: "class",
    date: today,
    start: "10:00",
    end: "11:15",
    location: "Room 204",
    description: ""
  },
  {
    id: "physics",
    title: "Physics lecture",
    type: "class",
    date: day(1),
    start: "09:00",
    end: "10:15",
    location: "Science Hall",
    description: ""
  }
];

function getMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function Calendar() {
  const [events, setEvents] = useState(() => readStorage(calendarKey, sampleEvents));
  const [month, setMonth] = useState(getMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState(today);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const calendar = useRef(null);

  const thisWeek = events.filter((item) => item.date >= today && item.date <= weekEnd);
  const classes = events.filter((item) => item.date === today && item.type === "class");
  const deadlines = thisWeek.filter((item) => item.type === "assignment");
  const exams = events.filter(
    (item) => item.type === "exam" && item.date.slice(0, 7) === dateKey(month).slice(0, 7)
  );
  const agenda = events.filter((item) => item.date === selectedDate);

  const monthName = month.toLocaleDateString("en", { month: "long", year: "numeric" });
  const selectedName = new Date(selectedDate + "T12:00:00").toLocaleDateString("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  function changeMonth(step) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + step, 1));
  }

  function selectDate(date) {
    setSelectedDate(dateKey(date));
    setMonth(getMonth(date));
  }

  function goToToday() {
    selectDate(new Date());
    calendar.current.scrollIntoView({ behavior: "smooth", block: "center" });
    setMessage("Showing today, " + formatDate(today) + ".");
  }

  function save(newList) {
    setEvents(newList);
    writeStorage(calendarKey, newList);
  }

  function addEvent(newEvent) {
    save([...events, newEvent]);
    selectDate(new Date(newEvent.date + "T12:00:00"));
    setShowForm(false);
  }

  function deleteEvent(id) {
    if (!window.confirm("Delete this event?")) return;
    save(events.filter((item) => item.id !== id));
  }

  return (
    <DashboardLayout name="calendar" title="Calendar">
      <PageHeading
        eyebrow="PLAN WITH CONFIDENCE"
        title="My Calendar"
        text="Keep track of classes, assignments, and important academic dates."
      >
        <div className="heading-actions">
          <button className="btn btn-outline" type="button" onClick={goToToday}>
            <i className="bi bi-calendar-day"></i>
            Today
          </button>
          <button className="btn btn-primary" type="button" onClick={() => setShowForm(true)}>
            <i className="bi bi-plus-lg"></i>
            Add event
          </button>
        </div>
      </PageHeading>

      <section className="row g-3 overview-cards">
        <StatCard
          title="Today's classes"
          value={classes.length}
          text="Scheduled for today"
          icon="bi bi-easel"
          color="icon-blue"
        />
        <StatCard
          title="Upcoming events"
          value={thisWeek.length}
          text="Over the next 7 days"
          icon="bi bi-calendar2-week"
          color="icon-green"
        />
        <StatCard
          title="Assignment deadlines"
          value={deadlines.length}
          text="Coming up this week"
          icon="bi bi-journal-text"
          color="icon-gold"
        />
        <StatCard
          title="This month's exams"
          value={exams.length}
          text="Plan your revision"
          icon="bi bi-pencil-square"
          color="icon-lavender"
        />
      </section>

      <section className="panel-card calendar-panel" ref={calendar}>
        <div className="calendar-toolbar">
          <div className="calendar-month-control">
            <button
              className="icon-button"
              type="button"
              aria-label="Previous month"
              onClick={() => changeMonth(-1)}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <h2>{monthName}</h2>
            <button
              className="icon-button"
              type="button"
              aria-label="Next month"
              onClick={() => changeMonth(1)}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
          <div className="calendar-view-switch">
            <button type="button" className="is-selected">
              Month
            </button>
          </div>
        </div>
        <div className="calendar-legend">
          {legend.map((item) => (
            <span key={item.type}>
              <i className={"legend-dot event-" + item.type}></i>
              {item.label}
            </span>
          ))}
        </div>
        <MonthGrid
          month={month}
          events={events}
          selectedDate={selectedDate}
          onSelect={selectDate}
        />
      </section>

      <section className="panel-card selected-day-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">YOUR AGENDA</p>
            <h2>Selected Day</h2>
          </div>
          <span className="selected-day-label">{selectedName}</span>
        </div>
        <div className="selected-events">
          {agenda.map((item) => (
            <article className="agenda-event" key={item.id}>
              <strong>{item.title}</strong>
              <p>
                {item.start}–{item.end} · {item.location}
              </p>
              <button type="button" onClick={() => deleteEvent(item.id)}>
                Delete
              </button>
            </article>
          ))}
          {agenda.length === 0 && <p>No events scheduled.</p>}
        </div>
      </section>

      {showForm && (
        <EventForm date={selectedDate} onSave={addEvent} onClose={() => setShowForm(false)} />
      )}

      <Toast message={message} onClose={() => setMessage("")} />
    </DashboardLayout>
  );
}

export default Calendar;