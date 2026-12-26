import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import {
  classesKey,
  getClassName,
  sampleClasses,
  sampleStudents,
  studentsKey
} from "../data/professor.js";
import { readStorage } from "../utils/storage.js";

function ProfessorStudents() {
  const classes = readStorage(classesKey, sampleClasses);
  const students = readStorage(studentsKey, sampleStudents);

  return (
    <DashboardLayout professor name="professor-students" title="Students">
      <PageHeading
        eyebrow="YOUR LEARNERS"
        title="Students"
        text="Find a student and review their class progress, grades, and attendance."
      />

      <section className="panel-card">
        <div className="table-toolbar">
          <label className="search-box">
            <i className="bi bi-search"></i>
            <span className="visually-hidden">Search students</span>
            <input type="search" placeholder="Search name or email" />
          </label>
          <label className="filter-label">
            Class
            <select>
              <option value="">All classes</option>
            </select>
          </label>
          <label className="filter-label">
            Status
            <select>
              <option value="">All status</option>
              <option value="On track">On track</option>
              <option value="Needs support">Needs support</option>
            </select>
          </label>
        </div>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Average grade</th>
                <th>Attendance</th>
                <th>Status</th>
                <th>
                  <span className="visually-hidden">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{getClassName(classes, student.classId)}</td>
                  <td>{student.score}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default ProfessorStudents;