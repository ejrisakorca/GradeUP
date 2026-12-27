import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import Panel from "../components/Panel.jsx";
import { professorGradesKey, sampleProfessorGrades } from "../data/professor.js";
import { readStorage } from "../utils/storage.js";

function ProfessorGrades() {
  const grades = readStorage(professorGradesKey, sampleProfessorGrades);
  const total = grades.reduce((sum, grade) => sum + grade.score, 0);
  const average = grades.length ? (total / grades.length).toFixed(1) + "%" : "—";

  return (
    <DashboardLayout professor name="professor-grades" title="Grades">
      <PageHeading
        eyebrow="ASSESSMENT OVERVIEW"
        title="Grades"
        text="Record assessment results and follow class performance over time."
      >
        <button className="btn btn-primary" type="button">
          <i className="bi bi-plus-lg"></i>
          Enter grade
        </button>
      </PageHeading>

      <section className="row g-3 overview-cards">
        <StatCard
          column="col-6 col-xl-3"
          title="Class average"
          value={average}
          text="Across entered assessments"
          icon="bi bi-clipboard-data"
          color="icon-blue"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Highest average"
          value="—"
          text="Current class selection"
          icon="bi bi-graph-up-arrow"
          color="icon-green"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Students graded"
          value="0"
          text="With recorded results"
          icon="bi bi-people"
          color="icon-gold"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Assessments"
          value={grades.length}
          text="Entered results"
          icon="bi bi-award"
          color="icon-lavender"
        />
      </section>

      <section className="panel-card">
        <div className="table-toolbar">
          <label className="filter-label">
            Class
            <select></select>
          </label>
          <label className="filter-label">
            Period
            <select>
              <option value="">All periods</option>
              <option>Term 1</option>
              <option>Term 2</option>
              <option>Term 3</option>
            </select>
          </label>
          <label className="search-box">
            <i className="bi bi-search"></i>
            <span className="visually-hidden">Search students</span>
            <input type="search" placeholder="Search students" />
          </label>
        </div>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Subject</th>
                <th>Assessment</th>
                <th>Period</th>
                <th>Grade</th>
                <th>Feedback</th>
                <th>
                  <span className="visually-hidden">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {grades.map((grade) => (
                <tr key={grade.id}>
                  <td>{grade.studentName}</td>
                  <td>{grade.subject}</td>
                  <td>{grade.score}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {grades.length === 0 && (
          <div className="table-empty">No grade records match those filters.</div>
        )}
      </section>

      <Panel
        className="grade-insights"
        eyebrow="CLASS PERFORMANCE"
        title="Assessment averages"
        action={<span className="chart-caption">Average score out of 100</span>}
      >
        <div className="grade-chart"></div>
      </Panel>
    </DashboardLayout>
  );
}

export default ProfessorGrades;