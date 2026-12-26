import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import Toast from "../components/Toast.jsx";
import { readStorage, writeStorage } from "../utils/storage.js";
import "../css/settings.css";

const settingsKey = "gradeup.professor.settings.v1";
const dataKeys = [
  "gradeup.professor.profile.v1",
  "gradeup.professor.classes.v1",
  "gradeup.professor.students.v1",
  "gradeup.professor.assignments.v1",
  "gradeup.professor.grades.v1",
  "gradeup.professor.attendance.v1",
  "gradeup.professor.events.v1",
  settingsKey
];

function ProfessorSettings() {
  const [settings, setSettings] = useState(() =>
    readStorage(settingsKey, { startPage: "dashboard" })
  );
  const [message, setMessage] = useState("");

  function changeStartPage(event) {
    const newSettings = { ...settings, startPage: event.target.value };
    setSettings(newSettings);
    if (writeStorage(settingsKey, newSettings)) setMessage("Settings saved.");
  }

  function downloadData() {
    const data = {};
    dataKeys.forEach((key) => {
      data[key] = JSON.parse(localStorage.getItem(key));
    });

    const file = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "gradeup-professor-data.json";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function resetData() {
    if (!window.confirm("Delete your saved changes and restore the demo data?")) return;
    dataKeys.forEach((key) => localStorage.removeItem(key));
    window.location.reload();
  }

  return (
    <DashboardLayout professor name="settings" title="Settings">
      <PageHeading
        eyebrow="PROFESSOR ACCOUNT"
        title="Settings"
        text="Choose your preferences and manage your saved data."
      />

      <div className="settings-list">
        <section className="panel-card">
          <div className="panel-heading">
            <h2>Preferences</h2>
          </div>
          <div className="settings-row">
            <label htmlFor="settings-start-page">
              <strong>Start page</strong>
              <small>The page that opens after you log in.</small>
            </label>
            <select
              className="form-select"
              id="settings-start-page"
              value={settings.startPage}
              onChange={changeStartPage}
            >
              <option value="dashboard">Dashboard</option>
              <option value="classes">My Classes</option>
              <option value="students">Students</option>
              <option value="assignments">Assignments</option>
              <option value="grades">Grades</option>
              <option value="attendance">Attendance</option>
              <option value="calendar">Calendar</option>
            </select>
          </div>
          <div className="settings-row">
            <div>
              <strong>Profile</strong>
              <small>View your contact details.</small>
            </div>
            <Link className="btn btn-outline" to="/professor/profile">
              Open profile
            </Link>
          </div>
        </section>

        <section className="panel-card">
          <div className="panel-heading">
            <h2>Your data</h2>
          </div>
          <div className="settings-row">
            <div>
              <strong>Download data</strong>
              <small>Save your classes, students, assignments and grades as a file.</small>
            </div>
            <button className="btn btn-outline" type="button" onClick={downloadData}>
              <i className="bi bi-download"></i>
              Download
            </button>
          </div>
          <div className="settings-row">
            <div>
              <strong>Reset demo data</strong>
              <small>Delete your changes and start again.</small>
            </div>
            <button className="btn btn-danger-outline" type="button" onClick={resetData}>
              <i className="bi bi-arrow-counterclockwise"></i>
              Reset
            </button>
          </div>
        </section>
      </div>

      <Toast message={message} onClose={() => setMessage("")} />
    </DashboardLayout>
  );
}

export default ProfessorSettings;