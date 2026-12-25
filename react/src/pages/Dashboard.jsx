import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import Panel from "../components/Panel.jsx";
import { assignmentsKey, sampleAssignments } from "../data/assignments.js";
import { dateKey, readStorage } from "../utils/storage.js";
import "../css/dashboard-home.css";

const schedule = [
  {
    time: "10:00",
    part: "AM",
    subject: "Mathematics",
    place: "Room 204 · Dr. Arben Hoxha",
    color: "mark-blue",
    tag: "In 25 min"
  },
  {
    time: "12:30",
    part: "PM",
    subject: "Computer Science",
    place: "Lab 3 · Prof. Elira Berisha",
    color: "mark-green"
  },
  {
    time: "02:00",
    part: "PM",
    subject: "English",
    place: "Room 110 · Ms. Mira Gashi",
    color: "mark-gold"
  }
];

const subjects = [
  { name: "Mathematics", grade: 8, color: "dot-gold" },
  { name: "Physics", grade: 5, color: "dot-blue" },
  { name: "Computer Science", grade: 10, color: "dot-green" },
  { name: "English", grade: null, color: "dot-lavender" }
];

function Dashboard() {
  const assignments = readStorage(assignmentsKey, sampleAssignments);
  const today = dateKey(new Date());
  const open = assignments.filter((item) => item.status !== "completed");
  const upcoming = open.filter((item) => item.due >= today);

  return (
    <DashboardLayout name="dashboard" title="Dashboard">
      <section className="page-heading">
        <div>
          <p className="eyebrow">MONDAY, LET'S MAKE IT COUNT</p>
          <h1>
            Good morning, Era <span>☀</span>
          </h1>
          <p className="page-subtitle">Here’s a quick look at your academic week.</p>
        </div>
        <Link className="btn btn-primary" to="/calendar">
          <i className="bi bi-calendar-plus"></i>Plan your week
        </Link>
      </section>

      <section className="row g-3 overview-cards">
        <StatCard
          title="Classes today"
          value="3"
          text="Next class at 10:00 AM"
          icon="bi bi-calendar-event"
          color="icon-blue"
        />
        <StatCard
          title="Open assignments"
          value={open.length}
          text="Keep your momentum going"
          icon="bi bi-journal-check"
          color="icon-green"
        />
        <StatCard
          title="Overall average"
          value="7.7"
          unit="/ 10"
          text="Across 3 graded subjects"
          icon="bi bi-award"
          color="icon-gold"
        />
        <StatCard
          title="Attendance"
          value="87"
          unit="%"
          text="Above the 75% requirement"
          icon="bi bi-check2-circle"
          color="icon-lavender"
        />
      </section>

      <section className="row g-4 dashboard-panels">
        <div className="col-12 col-xl-7">
          <Panel
            eyebrow="YOUR DAY"
            title="Today’s schedule"
            action={
              <Link to="/calendar" className="text-link">
                Open calendar <i className="bi bi-arrow-up-right"></i>
              </Link>
            }
          >
            <div className="schedule-list">
              {schedule.map((item) => (
                <div className="schedule-item" key={item.subject}>
                  <time>
                    {item.time}
                    <small>{item.part}</small>
                  </time>
                  <span className={"schedule-mark " + item.color}></span>
                  <div>
                    <strong>{item.subject}</strong>
                    <small>{item.place}</small>
                  </div>
                  {item.tag && <span className="schedule-tag">{item.tag}</span>}
                </div>
              ))}
            </div>
          </Panel>
        </div>
        <div className="col-12 col-xl-5">
          <Panel
            eyebrow="COMING UP"
            title="Upcoming deadlines"
            action={
              <Link to="/assignments" className="text-link">
                All work <i className="bi bi-arrow-up-right"></i>
              </Link>
            }
          >
            <div className="deadline-list">
              {upcoming.length === 0 && <p className="deadlines-empty">No upcoming deadlines.</p>}
              {upcoming.map((item) => {
                const date = new Date(item.due + "T12:00:00");
                return (
                  <div className="deadline-item" key={item.id}>
                    <span className="deadline-date">
                      {date.getDate()}
                      <small>{date.toLocaleString("en", { month: "short" }).toUpperCase()}</small>
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.subject}</small>
                    </div>
                    <span className="status-pill status-pending">Pending</span>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>
      </section>

      <section className="row g-4 dashboard-panels">
        <div className="col-12 col-lg-7">
          <Panel
            eyebrow="YOUR PROGRESS"
            title="Subject snapshot"
            action={
              <Link to="/grades" className="text-link">
                View grades <i className="bi bi-arrow-up-right"></i>
              </Link>
            }
          >
            <div className="subject-progress">
              {subjects.map((subject) => (
                <div className="subject-row" key={subject.name}>
                  <span className={"subject-dot " + subject.color}></span>
                  <span>{subject.name}</span>
                  <strong className={subject.grade ? "" : "subject-pending"}>
                    {subject.grade || "In progress"}
                  </strong>
                  <div className="progress-track">
                    <span style={{ width: (subject.grade || 0) * 10 + "%" }}></span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
        <div className="col-12 col-lg-5">
          <Panel
            className="profile-settings-card"
            eyebrow="STUDENT PROFILE"
            title="Era Krasniqi"
            action={<span className="avatar avatar-large">EK</span>}
          >
            <p className="profile-summary">
              Computer Science · Semester 4<br />
              Student ID: GU-2026-184
            </p>
            <div className="profile-setting">
              <i className="bi bi-shield-check"></i>
              <span>
                <strong>Demo workspace</strong>
                <small>Your changes are saved in this browser.</small>
              </span>
            </div>
          </Panel>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default Dashboard;
