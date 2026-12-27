import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import Panel from "../components/Panel.jsx";
import { professorAttendanceKey } from "../data/professor.js";
import { formatDate } from "../utils/dates.js";
import { readStorage } from "../utils/storage.js";

function ProfessorAttendance() {
  const records = readStorage(professorAttendanceKey, []);
  const present = records.filter((item) => item.status === "Present" || item.status === "Late");
  const dates = new Set(records.map((item) => item.date));
  const rate = records.length ? Math.round((present.length / records.length) * 100) + "%" : "—";

  return (
    <DashboardLayout professor name="professor-attendance" title="Attendance">
      <PageHeading
        eyebrow="CLASS PARTICIPATION"
        title="Attendance"
        text="Record attendance by class and review each student's history."
      />

      <section className="row g-3 overview-cards">
        <StatCard
          column="col-6 col-xl-3"
          title="Overall attendance"
          value={rate}
          text="Across all recorded sessions"
          icon="bi bi-check2-circle"
          color="icon-blue"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Present today"
          value={present.length}
          text="In the selected class"
          icon="bi bi-person-check"
          color="icon-green"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Absent today"
          value={records.length - present.length}
          text="In the selected class"
          icon="bi bi-person-x"
          color="icon-gold"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Sessions recorded"
          value={dates.size}
          text="Class dates"
          icon="bi bi-clock-history"
          color="icon-lavender"
        />
      </section>

      <Panel
        className="take-attendance-panel"
        eyebrow="NEW SESSION"
        title="Take attendance"
        action={
          <button className="btn btn-outline" type="button">
            <i className="bi bi-download"></i>
            Export CSV
          </button>
        }
      >
        <div className="attendance-controls">
          <label className="filter-label">
            Class
            <select></select>
          </label>
          <label className="filter-label">
            Date
            <input type="date" />
          </label>
          <button className="btn btn-outline" type="button">
            Load class
          </button>
        </div>
        <div className="table-responsive">
          <table className="data-table attendance-edit-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Status</th>
                <th>Note (optional)</th>
              </tr>
            </thead>
          </table>
        </div>
        <div className="attendance-submit">
          <span>Select a class to load its students.</span>
          <button className="btn btn-primary" type="button">
            Save attendance
          </button>
        </div>
      </Panel>

      <Panel
        eyebrow="ATTENDANCE RECORD"
        title="Recent sessions"
        action={
          <label className="filter-label">
            Filter class
            <select>
              <option value="">All classes</option>
            </select>
          </label>
        }
      >
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Class</th>
                <th>Student</th>
                <th>Status</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {records.map((item) => (
                <tr key={item.date + item.studentName}>
                  <td>{formatDate(item.date)}</td>
                  <td>{item.studentName}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </DashboardLayout>
  );
}

export default ProfessorAttendance;