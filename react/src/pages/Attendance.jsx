import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import Panel from "../components/Panel.jsx";
import SearchField from "../components/SearchField.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Toast from "../components/Toast.jsx";
import "../css/attendance.css";

const records = [
  { date: "2026-11-01", subject: "Mathematics", status: "present", note: "" },
  { date: "2026-11-03", subject: "Physics", status: "present", note: "" },
  { date: "2026-11-05", subject: "Computer Science", status: "late", note: "Arrived after class." },
  { date: "2026-11-08", subject: "English", status: "present", note: "" },
  { date: "2026-11-10", subject: "Mathematics", status: "absent", note: "Please follow up." },
  { date: "2026-11-12", subject: "Physics", status: "excused", note: "Medical appointment." }
];

function countStatus(status) {
  return records.filter((record) => record.status === status).length;
}

const present = countStatus("present");
const late = countStatus("late");
const absent = countStatus("absent");
const attended = present + late;
const percentage = Math.round((attended / (attended + absent)) * 100);
const ringColor =
  "conic-gradient(var(--icon-attendance) " + percentage + "%, #eeeafb " + percentage + "%)";

function Attendance() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [message, setMessage] = useState("");

  const shown = records.filter((record) => {
    const text = (record.subject + " " + record.note).toLowerCase();
    if (!text.includes(search.toLowerCase().trim())) return false;
    if (status !== "all" && record.status !== status) return false;
    if (from && record.date < from) return false;
    if (to && record.date > to) return false;
    return true;
  });

  return (
    <DashboardLayout name="attendance" title="Attendance">
      <PageHeading
        eyebrow="CONSISTENCY BUILDS SUCCESS"
        title="My Attendance"
        text="Track your attendance and stay informed about your academic progress."
      >
        <button
          className="btn btn-outline"
          type="button"
          onClick={() => setMessage("Attendance export is ready.")}
        >
          <i className="bi bi-download"></i>
          Export CSV
        </button>
      </PageHeading>

      <section className="row g-3 overview-cards">
        <StatCard
          title="Overall attendance"
          value={percentage + "%"}
          text="Present and late count as attended"
          icon="bi bi-pie-chart"
          color="icon-lavender"
        />
        <StatCard
          title="Classes attended"
          value={attended}
          text="Present or late arrivals"
          icon="bi bi-person-check"
          color="icon-green"
        />
        <StatCard
          title="Classes missed"
          value={absent}
          text="Recorded absences"
          icon="bi bi-person-x"
          color="icon-red"
        />
        <StatCard
          title="Late arrivals"
          value={late}
          text="Arrivals after class started"
          icon="bi bi-clock-history"
          color="icon-gold"
        />
      </section>

      <section className="row g-4 attendance-visuals">
        <div className="col-12 col-xl-5">
          <Panel
            className="attendance-summary"
            eyebrow="AT A GLANCE"
            title="Attendance overview"
            action={
              <span className="metric-icon icon-lavender">
                <i className="bi bi-activity"></i>
              </span>
            }
          >
            <div className="attendance-ring-wrap">
              <div className="attendance-ring" style={{ background: ringColor }}>
                <div>
                  <strong>{percentage}%</strong>
                  <small>overall</small>
                </div>
              </div>
              <div className="attendance-key">
                <p>
                  <span className="key-dot key-present"></span>Present <strong>{present}</strong>
                </p>
                <p>
                  <span className="key-dot key-absent"></span>Absent <strong>{absent}</strong>
                </p>
                <p>
                  <span className="key-dot key-late"></span>Late <strong>{late}</strong>
                </p>
              </div>
            </div>
            <p
              className={
                percentage >= 75 ? "requirement-message" : "requirement-message below-requirement"
              }
            >
              {percentage >= 75
                ? "You are meeting the 75% attendance requirement."
                : "Attendance is below the 75% requirement."}
            </p>
          </Panel>
        </div>
      </section>

      <section className="row g-4">
        <div className="col-12">
          <Panel
            className="attendance-record-panel"
            eyebrow="CLASS HISTORY"
            title="Attendance records"
            action={<span className="result-count">{shown.length} records</span>}
          >
            <div className="attendance-filters">
              <div className="filter-inputs">
                <SearchField
                  placeholder="Search subject, teacher or note"
                  value={search}
                  onChange={setSearch}
                />
                <select
                  className="form-select"
                  aria-label="Filter by status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                >
                  <option value="all">All records</option>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                  <option value="excused">Excused</option>
                </select>
              </div>
              <div className="date-range">
                <label htmlFor="attendance-from">From</label>
                <input
                  id="attendance-from"
                  type="date"
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                />
                <label htmlFor="attendance-to">To</label>
                <input
                  id="attendance-to"
                  type="date"
                  value={to}
                  onChange={(event) => setTo(event.target.value)}
                />
              </div>
            </div>
            <div className="table-responsive attendance-table-wrap">
              <table className="table attendance-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Subject / teacher</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((record) => (
                    <tr key={record.date}>
                      <td>{record.date}</td>
                      <td>{record.subject}</td>
                      <td>
                        <span className={"status-pill status-" + record.status}>
                          {record.status}
                        </span>
                      </td>
                      <td>{record.note || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {shown.length === 0 && (
              <EmptyState
                icon="bi bi-calendar2-x"
                title="No records found"
                text="Try clearing a filter or selecting a wider date range."
              />
            )}
          </Panel>
        </div>
      </section>

      <Toast message={message} onClose={() => setMessage("")} />
    </DashboardLayout>
  );
}

export default Attendance;