import { useState } from "react";
import { Link } from "react-router-dom";
import AboutLayout from "../components/AboutLayout.jsx";
import BackLink from "../components/BackLink.jsx";
import TabButtons from "../components/TabButtons.jsx";
import "../css/our-mission.css";

const tabs = [
  { id: "gradeup", label: "With GradeUP" },
  { id: "traditional", label: "Traditional Way" }
];

const impacts = [
  {
    label: "Grade visibility",
    title: "Real-Time & Transparent",
    text: "Students see itemized scores and weighted averages the moment a professor submits them.",
    traditional: "Grades are scattered across separate portals and shared documents."
  },
  {
    label: "Course materials",
    title: "Organized by Module",
    text: "Lecture slides, lab tasks, and submission deadlines live together in one structured timeline.",
    traditional: "Materials are split between emails, folders, and classroom pages."
  },
  {
    label: "Student stress",
    title: "Calm & Predictable",
    text: "Clear progress indicators help students stay ahead of deadlines without last-minute surprises.",
    traditional: "Students manually track deadlines and calculate their own progress."
  }
];

function OurMission() {
  const [view, setView] = useState("gradeup");

  return (
    <AboutLayout name="mission">
      <BackLink className="mission-back" />

      <section className="mission-hero detail-section">
        <div className="mission-hero-copy">
          <span className="detail-kicker">
            <i className="bi bi-bullseye"></i> Our purpose
          </span>
          <h1>Make every academic day easier to understand.</h1>
          <p>
            GradeUP turns scattered academic information into a clear, dependable experience for
            students and teachers.
          </p>
          <Link className="btn btn-primary" to="/features">
            Explore the platform <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
        <div className="mission-hero-visual">
          <div className="mission-visual-panel">
            <div className="mission-visual-header">
              <span>
                <i className="bi bi-mortarboard-fill"></i> GradeUP
              </span>
              <small>Academic clarity</small>
            </div>
            <div className="mission-flow">
              <div className="mission-flow-step">
                <i className="bi bi-calendar3"></i>
                <div>
                  <strong>Plan</strong>
                  <span>Organize every deadline</span>
                </div>
              </div>
              <div className="mission-flow-line">
                <i className="bi bi-chevron-down"></i>
              </div>
              <div className="mission-flow-step mission-flow-featured">
                <i className="bi bi-bar-chart-fill"></i>
                <div>
                  <strong>Track</strong>
                  <span>See progress in real time</span>
                </div>
              </div>
              <div className="mission-flow-line">
                <i className="bi bi-chevron-down"></i>
              </div>
              <div className="mission-flow-step">
                <i className="bi bi-check-circle-fill"></i>
                <div>
                  <strong>Progress</strong>
                  <span>Make confident decisions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-pillars detail-section">
        <div className="mission-section-heading">
          <span className="detail-kicker">How we deliver</span>
          <h2>Three Pillars of Our Mission</h2>
        </div>
        <div className="mission-pillar-grid">
          <article className="mission-pillar">
            <div className="mission-pillar-top">
              <span>01</span>
              <span>Clarity</span>
            </div>
            <h3>Centralize Academic Data</h3>
            <p>
              Bring syllabi, assignment deadlines, attendance records, and cumulative GPA tracking
              into one clean, unified dashboard.
            </p>
            <div className="mission-pillar-result">
              <i className="bi bi-check-lg"></i>
              <span>Zero scattered portals or lost PDFs</span>
            </div>
          </article>
          <article className="mission-pillar mission-pillar-featured">
            <div className="mission-pillar-top">
              <span>02</span>
              <span>Empowerment</span>
            </div>
            <h3>Support Proactive Progress</h3>
            <p>
              Give students real-time visibility into their academic standing so they can plan study
              time early instead of reacting after finals.
            </p>
            <div className="mission-pillar-result">
              <i className="bi bi-check-lg"></i>
              <span>Instant GPA and milestone insights</span>
            </div>
          </article>
          <article className="mission-pillar">
            <div className="mission-pillar-top">
              <span>03</span>
              <span>Efficiency</span>
            </div>
            <h3>Streamline Faculty Workflows</h3>
            <p>
              Equip professors with fast grading tools and structured course announcements, freeing
              up more hours for mentorship and teaching.
            </p>
            <div className="mission-pillar-result">
              <i className="bi bi-check-lg"></i>
              <span>Up to 60% faster grade publishing</span>
            </div>
          </article>
        </div>
      </section>

      <section className="mission-impact detail-section">
        <div className="mission-impact-heading">
          <div>
            <span className="detail-kicker">Real-world impact</span>
            <h2>Transforming the Semester Experience</h2>
          </div>
          <TabButtons
            className="mission-impact-toggle"
            tabs={tabs}
            selected={view}
            onSelect={setView}
          />
        </div>
        <div className="mission-impact-grid">
          {impacts.map((item) => (
            <article className="mission-impact-card" key={item.label}>
              {view === "gradeup" ? (
                <div className="mission-impact-gradeup">
                  <span>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ) : (
                <div className="mission-impact-traditional">
                  <strong>Traditional Way</strong>
                  <p>{item.traditional}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </AboutLayout>
  );
}

export default OurMission;
