import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import {
  classesKey,
  getClassName,
  professorAssignmentsKey,
  sampleClasses,
  sampleProfessorAssignments
} from "../data/professor.js";
import { formatDate } from "../utils/dates.js";
import { readStorage } from "../utils/storage.js";

function ProfessorAssignments() {
  const classes = readStorage(classesKey, sampleClasses);
  const assignments = readStorage(professorAssignmentsKey, sampleProfessorAssignments);

  return (
    <DashboardLayout professor name="professor-assignments" title="Assignments">
      <PageHeading
        eyebrow="PLAN & REVIEW"
        title="Assignments"
        text="Create classwork and track submissions in one place."
      >
        <button className="btn btn-primary" type="button">
          <i className="bi bi-plus-lg"></i>
          Create assignment
        </button>
      </PageHeading>

      <section className="row g-3 overview-cards">
        <StatCard
          column="col-6 col-xl-3"
          title="Total assignments"
          value={assignments.length}
          text="Created for your classes"
          icon="bi bi-journal-text"
          color="icon-blue"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Open"
          value={assignments.length}
          text="Accepting submissions"
          icon="bi bi-hourglass-split"
          color="icon-gold"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Submitted"
          value="0"
          text="Submissions received"
          icon="bi bi-check2-square"
          color="icon-green"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="To review"
          value="0"
          text="Waiting for feedback"
          icon="bi bi-pencil-square"
          color="icon-lavender"
        />
      </section>

      <section className="panel-card">
        <div className="table-toolbar">
          <label className="search-box">
            <i className="bi bi-search"></i>
            <span className="visually-hidden">Search assignments</span>
            <input type="search" placeholder="Search assignments" />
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
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
            </select>
          </label>
        </div>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Class</th>
                <th>Due date</th>
                <th>Submissions</th>
                <th>Review status</th>
                <th>
                  <span className="visually-hidden">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{getClassName(classes, item.classId)}</td>
                  <td>{formatDate(item.due)}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {assignments.length === 0 && (
          <div className="table-empty">No assignments match those filters.</div>
        )}
      </section>
    </DashboardLayout>
  );
}

export default ProfessorAssignments;