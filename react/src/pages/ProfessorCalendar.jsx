import { useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import ProfessorMonthGrid from "../components/ProfessorMonthGrid.jsx";
import ProfessorEventForm from "../components/ProfessorEventForm.jsx";
import Toast from "../components/Toast.jsx";
import { classesKey, getClassName, sampleClasses } from "../data/professor.js";
import { formatDate } from "../utils/dates.js";
import { dateKey, readStorage, writeStorage } from "../utils/storage.js";

const eventsKey = "gradeup.professor.events.v1";

function getMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function getShortDate(value) {
  const date = new Date(value + "T12:00:00");
  return date.toLocaleDateString("en", { month: "short", day: "numeric" });
}

function ProfessorCalendar() {
  const [events, setEvents] = useState(() => readStorage(eventsKey, []));
  const [month, setMonth] = useState(getMonth(new Date()));
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const calendar = useRef(null);

  const classes = readStorage(classesKey, sampleClasses);
  const today = dateKey(new Date());
  const upcoming = events.filter((item) => item.date >= today);
  const monthName = month.toLocaleDateString("en", { month: "long", year: "numeric" });

  function getDetails(item) {
    const details = [item.type];
    if (item.classId) details.push(getClassName(classes, item.classId));
    if (item.location) details.push(item.location);
    if (item.notes) details.push(item.notes);
    return details.join(" · ");
  }

  function changeMonth(step) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + step, 1));
  }

  function goToToday() {
    setMonth(getMonth(new Date()));
    calendar.current.scrollIntoView({ behavior: "smooth", block: "center" });
    setMessage("Showing today, " + formatDate(today) + ".");
  }

  function addEvent(newEvent) {
    const newList = [...events, newEvent];
    newList.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    setEvents(newList);
    setMonth(getMonth(new Date(newEvent.date + "T12:00:00")));
    setShowForm(false);
    if (writeStorage(eventsKey, newList)) setMessage("Event saved.");
  }

  function deleteEvent(id) {
    if (!window.confirm("Delete this event?")) return;
    const newList = events.filter((item) => item.id !== id);
    setEvents(newList);
    writeStorage(eventsKey, newList);
  }

  return (
    <DashboardLayout professor name="professor-calendar" title="Calendar">
      <PageHeading
        eyebrow="YOUR TEACHING SCHEDULE"
        title="Calendar"
        text="Plan class sessions, meetings, and important academic dates."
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

      <section className="calendar-layout">
        <article className="panel-card calendar-panel" ref={calendar}>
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
            <div className="calendar-views">
              <button className="view-button active" type="button">
                Month
              </button>
              <button className="view-button" type="button">
                Week
              </button>
              <button className="view-button" type="button">
                Day
              </button>
            </div>
          </div>
          <ProfessorMonthGrid month={month} events={events} />
        </article>

        <aside className="panel-card calendar-agenda">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">SCHEDULE</p>
              <h2>Upcoming events</h2>
            </div>
          </div>
          {upcoming.map((item) => (
            <div className="agenda-event" key={item.id}>
              <time>
                {getShortDate(item.date)}
                <br />
                {item.time}
              </time>
              <div>
                <strong>{item.title}</strong>
                <small>{getDetails(item)}</small>
              </div>
              <button type="button" onClick={() => deleteEvent(item.id)}>
                Delete
              </button>
            </div>
          ))}
          {upcoming.length === 0 && <p className="calendar-empty">No upcoming events.</p>}
        </aside>
      </section>

      {showForm && (
        <ProfessorEventForm
          date={today}
          classes={classes}
          onSave={addEvent}
          onClose={() => setShowForm(false)}
        />
      )}

      <Toast message={message} onClose={() => setMessage("")} />
    </DashboardLayout>
  );
}

export default ProfessorCalendar;