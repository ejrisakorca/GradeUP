import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";

const cards = [
  {
    title: "Calendar",
    text: "Stay on top of your schedule",
    icon: "bi bi-calendar3 icon-calendar"
  },
  {
    title: "Assignments",
    text: "Track your tasks and deadlines",
    icon: "bi bi-book-half icon-assignments"
  },
  { title: "Grades", text: "Monitor your performance", icon: "bi bi-award-fill icon-grades" },
  { title: "Attendance", text: "Check your attendance", icon: "bi bi-people-fill icon-attendance" }
];

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="blob blob-lavender"></div>
        <div className="blob blob-sage"></div>
        <div className="blob blob-beige"></div>

        <div className="container hero-content">
          <div className="hero-text">
            <h1>
              Take Control of Your <span className="text-accent">Academic</span> Journey.
            </h1>
            <p>
              GradeUP brings your academic information together, helping students and teachers stay
              organized, informed and on track.
            </p>
            <div className="hero-buttons">
              <Link to="/login" className="btn btn-primary">
                Get Started <i className="bi bi-arrow-right"></i>
              </Link>
              <Link to="/about" className="btn btn-outline">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img src="/img/Fakulteti_Teknik_-_Prishtine.jpg" alt="University campus building" />
          </div>
        </div>

        <div className="container quick-cards">
          {cards.map((card) => (
            <Card key={card.title} title={card.title} text={card.text} icon={card.icon} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
