import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import Panel from "../components/Panel.jsx";
import {
  classesKey,
  professorAssignmentsKey,
  sampleClasses,
  sampleProfessorAssignments,
  sampleStudents,
  studentsKey
} from "../data/professor.js";
import { readStorage } from "../utils/storage.js";

const quickActions = [
  {
    to: "/professor/assignments",
    icon: "bi bi-journal-plus",
    title: "Create assignment",
    text: "Share work with a class"
  },
  {
    to: "/professor/grades",
    icon: "bi bi-pencil-square",
    title: "Enter grades",
    text: "Update student results"
  },
  {
    to: "/professor/attendance",
    icon: "bi bi-person-check",
    title: "Take attendance",
    text: "Record today's class"
  },
  {
    to: "/professor/calendar",
    icon: "bi bi-calendar-plus",
    title: "Schedule meeting",
    text: "Add a calendar event"
  }
];

function ProfessorDashboard() {
  const classes = readStorage(classesKey, sampleClasses);
  const students = readStorage(studentsKey, sampleStudents);
  const assignments = readStorage(professorAssignmentsKey, sampleProfessorAssignments);

  return (
    <DashboardLayout professor name="professor-dashboard" title="Dashboard">
      <PageHeading
        eyebrow="YOUR TEACHING WORKSPACE"
        title="Professor Dashboard"
        text="A clear view of your classes, students, and academic priorities."
      >
        <Link className="btn btn-primary" to="/professor/calendar">
          <i className="bi bi-calendar3"></i>
          View calendar
        </Link>
      </PageHeading>

      <section className="welcome-banner">
        <div>
          <p className="eyebrow">MONDAY, LET'S MAKE IT COUNT</p>
          <h2>Good morning, Prof. Arta Kelmendi!</h2>
          <p>Here's what's happening with your classes today.</p>
        </div>
        <span className="welcome-icon">
          <i className="bi bi-sun"></i>
        </span>
      </section>

      <section className="row g-3 overview-cards">
        <StatCard
          title="My classes"
          value={classes.length}
          text="Across 3 subjects"
          icon="bi bi-easel"
          color="icon-blue"
        />
        <StatCard
          title="Total students"
          value={students.length}
          text="Across all classes"
          icon="bi bi-people"
          color="icon-green"
        />
        <StatCard
          title="Pending assignments"
          value={assignments.length}
          text="Submissions to review"
          icon="bi bi-journal-text"
          color="icon-gold"
        />
        <StatCard
          title="Upcoming meetings"
          value="3"
          text="Scheduled this week"
          icon="bi bi-calendar-event"
          color="icon-lavender"
        />
      </section>

      <section className="row g-4 professor-panels">
        <div className="col-12 col-xl-7">
          <Panel
            eyebrow="YOUR COURSES"
            title="My classes"
            action={
              <Link className="text-link" to="/professor/classes">
                View all <i className="bi bi-arrow-up-right"></i>
              </Link>
            }
          >
            <div className="professor-class-list">
              {classes.map((item) => (
                <Link className="prof-class-item" to="/professor/classes" key={item.id}>
                  {item.name}
                </Link>
              ))}
            </div>
          </Panel>
        </div>
        <div className="col-12 col-xl-5">
          <Panel
            eyebrow="TODAY"
            title="Upcoming schedule"
            action={
              <Link className="text-link" to="/professor/calendar">
                Full calendar <i className="bi bi-arrow-up-right"></i>
              </Link>
            }
          />
        </div>
      </section>

      <section className="row g-4 professor-panels">
        <div className="col-12 col-xl-7">
          <Panel eyebrow="LATEST UPDATES" title="Recent activity" />
        </div>
        <div className="col-12 col-xl-5">
          <Panel eyebrow="QUICK ACTIONS" title="Get things done">
            <div className="quick-actions">
              {quickActions.map((action) => (
                <Link className="quick-action" to={action.to} key={action.title}>
                  <i className={action.icon}></i>
                  <span>
                    <strong>{action.title}</strong>
                    <small>{action.text}</small>
                  </span>
                  <i className="bi bi-arrow-up-right"></i>
                </Link>
              ))}
            </div>
          </Panel>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default ProfessorDashboard;