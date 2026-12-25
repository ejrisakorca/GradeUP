import Card from "../components/Card.jsx";

const features = [
  {
    title: "Calendar",
    text: "View schedules, deadlines and events.",
    icon: "bi bi-calendar3 icon-calendar"
  },
  {
    title: "Assignments",
    text: "Track and submit your assignments.",
    icon: "bi bi-file-earmark-text icon-assignments"
  },
  {
    title: "Grades",
    text: "Check your grades and progress.",
    icon: "bi bi-bar-chart-fill icon-assignments"
  },
  {
    title: "Profile",
    text: "Manage your account details.",
    icon: "bi bi-person-fill icon-calendar"
  },
  {
    title: "Attendance",
    text: "View your attendance records.",
    icon: "bi bi-check-circle-fill icon-assignments"
  }
];

function Features() {
  return (
    <main>
      <section className="features">
        <div className="container">
          <h2>Our Features</h2>
          <p className="text-muted">Everything you need in one place.</p>
          <div className="features-grid">
            {features.map((feature) => (
              <Card
                key={feature.title}
                title={feature.title}
                text={feature.text}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Features;
