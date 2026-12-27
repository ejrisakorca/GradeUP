import Card from "../components/Card.jsx";

const studentFeatures = [
  {
    title: "Calendar",
    text: "View schedules, deadlines and events.",
    icon: "bi bi-calendar3 icon-calendar",
    page: "calendar"
  },
  {
    title: "Assignments",
    text: "Track your assignments and due dates.",
    icon: "bi bi-file-earmark-text icon-assignments",
    page: "assignments"
  },
  {
    title: "Grades",
    text: "Check your grades and progress.",
    icon: "bi bi-bar-chart-fill icon-assignments",
    page: "grades"
  },
  {
    title: "Attendance",
    text: "View your attendance records.",
    icon: "bi bi-check-circle-fill icon-assignments",
    page: "attendance"
  },
  {
    title: "Study Timer",
    text: "Stay focused while you study.",
    icon: "bi bi-stopwatch icon-calendar",
    page: "timer"
  },
  {
    title: "Study Materials",
    text: "Keep your notes and files in one place.",
    icon: "bi bi-book-half icon-assignments",
    page: "study-materials"
  }
];

const professorFeatures = [
  {
    title: "My Classes",
    text: "Organize your classes in one place.",
    icon: "bi bi-easel icon-calendar",
    page: "classes"
  },
  {
    title: "Students",
    text: "View the students in your classes.",
    icon: "bi bi-people-fill icon-assignments",
    page: "students"
  },
  {
    title: "Assignments",
    text: "Manage coursework and due dates.",
    icon: "bi bi-file-earmark-text icon-assignments",
    page: "assignments"
  },
  {
    title: "Grades",
    text: "Keep track of student grades.",
    icon: "bi bi-bar-chart-fill icon-assignments",
    page: "grades"
  },
  {
    title: "Attendance",
    text: "Follow attendance for each class.",
    icon: "bi bi-check-circle-fill icon-assignments",
    page: "attendance"
  },
  {
    title: "Announcements",
    text: "Share updates with your students.",
    icon: "bi bi-megaphone-fill icon-calendar",
    page: "announcements"
  }
];

function Features() {
  return (
    <main>
      <section className="features">
        <div className="container">
          <h2>Our Features</h2>
          <p className="text-muted">Everything you need in one place.</p>

          <h3 className="features-title">For Students</h3>
          <div className="features-grid">
            {studentFeatures.map((feature) => (
              <Card
                key={feature.title}
                title={feature.title}
                text={feature.text}
                icon={feature.icon}
                link={"/login?role=student&next=" + feature.page}
              />
            ))}
          </div>

          <h3 className="features-title">For Professors</h3>
          <div className="features-grid">
            {professorFeatures.map((feature) => (
              <Card
                key={feature.title}
                title={feature.title}
                text={feature.text}
                icon={feature.icon}
                link={"/login?role=teacher&next=" + feature.page}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Features;