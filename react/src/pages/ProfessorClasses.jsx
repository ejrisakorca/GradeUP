import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import { classesKey, sampleClasses, sampleStudents, studentsKey } from "../data/professor.js";
import { readStorage } from "../utils/storage.js";

function ProfessorClasses() {
  const classes = readStorage(classesKey, sampleClasses);
  const students = readStorage(studentsKey, sampleStudents);

  return (
    <DashboardLayout professor name="professor-classes" title="My Classes">
      <PageHeading
        eyebrow="COURSE OVERVIEW"
        title="My Classes"
        text="Manage your courses, review class performance, and support your students."
      >
        <button className="btn btn-primary" type="button">
          <i className="bi bi-plus-lg"></i>
          Create class
        </button>
      </PageHeading>

      <section className="row g-3 overview-cards">
        <StatCard
          column="col-6 col-xl-3"
          title="Total classes"
          value={classes.length}
          text="Active this academic year"
          icon="bi bi-easel"
          color="icon-blue"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Total students"
          value={students.length}
          text="Enrolled in your classes"
          icon="bi bi-people"
          color="icon-green"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Average class grade"
          value="0"
          text="Across recorded results"
          icon="bi bi-award"
          color="icon-gold"
        />
        <StatCard
          column="col-6 col-xl-3"
          title="Attendance rate"
          value="0%"
          text="Combined class average"
          icon="bi bi-check2-circle"
          color="icon-lavender"
        />
      </section>

      <section className="row g-3">
        {classes.map((item) => (
          <article className="class-card" key={item.id}>
            <h2>{item.name}</h2>
            <p>
              {item.subject} · {item.room}
            </p>
          </article>
        ))}
      </section>
    </DashboardLayout>
  );
}

export default ProfessorClasses;