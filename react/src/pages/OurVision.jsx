import { useState } from "react";
import { Link } from "react-router-dom";
import AboutNav from "../components/AboutNav.jsx";
import "../css/our-vision.css";

const pillars = [
  { number: "Pillar 01", title: "Unified Campus Ecosystem", icon: "bi bi-display", status: "Active foundation", text: "Seamless integration between lecture schedules, digital libraries, lab grading, and advisor mentorship in one login." },
  { number: "Pillar 02", title: "Intelligent Study Insights", icon: "bi bi-stars", status: "Next milestone", text: "Ethical, student-owned analytics that highlight weak subjects early and recommend personalized study schedules." },
  { number: "Pillar 03", title: "Learn Anywhere, Any Device", icon: "bi bi-phone", status: "Inclusive access", text: "Offline-capable mobile access and low-bandwidth optimization so every student stays connected." },
  { number: "Pillar 04", title: "Verifiable Academic Credentials", icon: "bi bi-check-circle", status: "Future standard", text: "Tamper-proof digital transcripts and skill portfolios students can share with employers and universities." }
];

const roadmap = [
  {
    year: "2026",
    label: "2026",
    heading: "2026 — Core Campus Launch",
    title: "Complete Digital Gradebook & Student Hub",
    text: "Launch real-time course management, instant grade analytics, and mobile-friendly student dashboards across university departments.",
    status: "Status: In production"
  },
  {
    year: "2027",
    label: "2027",
    heading: "2027 — Intelligent Learning Layer",
    title: "Personalized Progress & Study Guidance",
    text: "Introduce private learning insights that help students identify risks, plan focused study sessions, and communicate with advisors.",
    status: "Status: In development"
  },
  {
    year: "2028",
    label: "2028+",
    heading: "2028+ — Connected Academic Network",
    title: "Portable Credentials & Cross-Campus Access",
    text: "Expand verified credentials and secure academic records so learners can move between institutions with confidence.",
    status: "Status: Long-term goal"
  }
];

function OurVision() {
  const [year, setYear] = useState("2026");
  const selected = roadmap.find((item) => item.year === year);

  return (
    <main className="vision-main">
      <section className="about-detail vision-page">
        <div className="detail-blob detail-blob-one"></div>
        <div className="detail-blob detail-blob-two"></div>

        <div className="container">
          <Link className="detail-back vision-back" to="/about"><i className="bi bi-arrow-left"></i> Back to About Us</Link>

          <section className="vision-hero detail-section">
            <div className="vision-intro">
              <span className="vision-kicker"><i className="bi bi-eye"></i> Our vision</span>
              <h1>A smarter, more connected learning environment for everyone.</h1>
              <p>We envision a future where technology quietly powers academic excellence, connecting classrooms, personalizing study paths, and making higher education accessible across every device and institution.</p>
              <div className="vision-horizon">
                <span>Horizon 2026–2030</span>
                <span>Connected education</span>
              </div>
            </div>

            <div className="vision-pillars">
              {pillars.map((pillar, index) => (
                <article className={index === 0 ? "vision-pillar vision-pillar-featured" : "vision-pillar"} key={pillar.number}>
                  <i className={pillar.icon}></i>
                  <span>{pillar.number}</span>
                  <h2>{pillar.title}</h2>
                  <p>{pillar.text}</p>
                  <small><i className="bi bi-circle-fill"></i> {pillar.status}</small>
                </article>
              ))}
            </div>
          </section>

          <section className="vision-roadmap-section detail-section">
            <div className="vision-roadmap-heading">
              <div>
                <span className="vision-kicker">Interactive roadmap</span>
                <h2>Explore Our Future Milestones</h2>
              </div>
              <div className="vision-year-buttons">
                {roadmap.map((item) => (
                  <button type="button" key={item.year} className={year === item.year ? "is-active" : ""} onClick={() => setYear(item.year)}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <article className="vision-roadmap-card">
              <span className="vision-roadmap-year">{selected.heading}</span>
              <h3>{selected.title}</h3>
              <p>{selected.text}</p>
              <span className="vision-status">{selected.status}</span>
            </article>
          </section>

          <AboutNav />
        </div>
      </section>
    </main>
  );
}

export default OurVision;