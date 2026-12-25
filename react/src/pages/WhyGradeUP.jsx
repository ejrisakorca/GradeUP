import { useState } from "react";
import { Link } from "react-router-dom";
import AboutNav from "../components/AboutNav.jsx";
import "../css/why-gradeup.css";

const audiences = [
  {
    id: "students",
    label: "For Students",
    description: "GradeUP gives students one clear place to follow grades, deadlines, course materials, and academic progress.",
    benefits: [
      { title: "Live GPA & Progress Tracker", text: "Know exactly where you stand in every course with automatic weighted grade breakdowns and semester averages." },
      { title: "Zero Missed Deadlines", text: "Smart timeline views organize upcoming exams, lab submissions, and project milestones in one calm interface." },
      { title: "Fast & Mobile-Ready", text: "Check exam schedules or newly posted results between lectures on your phone without clunky pinch-to-zoom tables." }
    ]
  },
  {
    id: "professors",
    label: "For Professors",
    description: "GradeUP helps professors publish grades, organize course content, and keep students informed without repetitive administrative work.",
    benefits: [
      { title: "Fast Grade Publishing", text: "Enter itemized scores and publish accurate results with clear calculations and fewer manual steps." },
      { title: "Organized Course Spaces", text: "Keep materials, announcements, assignments, and deadlines together in one structured course workspace." },
      { title: "Clear Student Insights", text: "Spot progress and attendance patterns quickly so you can offer help before small issues become larger problems." }
    ]
  },
  {
    id: "faculty",
    label: "For Faculty",
    description: "GradeUP gives faculty teams a reliable, connected academic platform that supports collaboration, consistency, and better decisions.",
    benefits: [
      { title: "Connected Academic Data", text: "Bring course, grade, attendance, and student information together in a consistent view across departments." },
      { title: "Simple Collaboration", text: "Share updates and responsibilities with teaching teams through clear, organized academic workflows." },
      { title: "Reliable Reporting", text: "Access consistent reports and progress summaries that support planning without complicated spreadsheets." }
    ]
  }
];

const comparison = [
  { topic: "User interface & readability", gradeup: "Clean, calm, distraction-free design", others: "Cluttered menus and 2000s-era tables" },
  { topic: "Mobile responsiveness", gradeup: "Adaptive on phones, tablets, and laptops", others: "Desktop-only layouts that break on mobile" },
  { topic: "Grade transparency", gradeup: "Instant itemized feedback and live GPA", others: "Delayed static PDF lists at semester end" },
  { topic: "Setup & onboarding", gradeup: "Intuitive in under two minutes", others: "Requires training manuals and IT tickets" }
];

function WhyGradeUP() {
  const [audience, setAudience] = useState("students");
  const selected = audiences.find((item) => item.id === audience);

  return (
    <main className="why-main">
      <section className="about-detail why-page">
        <div className="detail-blob detail-blob-one"></div>
        <div className="detail-blob detail-blob-two"></div>

        <div className="container">
          <Link className="detail-back why-back" to="/about"><i className="bi bi-arrow-left"></i> Back to About Us</Link>

          <section className="why-hero detail-section">
            <span className="why-kicker"><i className="bi bi-heart-fill"></i> Why GradeUP?</span>
            <h1>Because your education matters.</h1>
            <p>{selected.description}</p>
            <div className="why-tabs">
              {audiences.map((item) => (
                <button type="button" key={item.id} className={audience === item.id ? "is-active" : ""} onClick={() => setAudience(item.id)}>
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          <section className="why-benefits detail-section">
            {selected.benefits.map((benefit, index) => (
              <article className="why-benefit" key={benefit.title}>
                <span>0{index + 1}</span>
                <h2>{benefit.title}</h2>
                <p>{benefit.text}</p>
              </article>
            ))}
          </section>

          <section className="why-comparison detail-section">
            <div className="why-comparison-heading">
              <div>
                <span className="why-kicker">Clear advantages</span>
                <h2>How GradeUP Stands Apart</h2>
                <p>A side-by-side look at why modern academic teams choose GradeUP.</p>
              </div>
            </div>
            <div className="why-comparison-table">
              <div className="why-comparison-row why-comparison-header">
                <span>Academic experience</span>
                <span>GradeUP platform</span>
                <span>Outdated portals</span>
              </div>
              {comparison.map((row) => (
                <div className="why-comparison-row" key={row.topic}>
                  <strong>{row.topic}</strong>
                  <span>{row.gradeup}</span>
                  <span>{row.others}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="why-cta detail-section">
            <div>
              <h2>Ready to experience a better academic workflow?</h2>
              <p>Join students and educators building a smarter, clearer learning environment with GradeUP.</p>
            </div>
            <div className="why-cta-actions">
              <Link className="btn why-btn-primary" to="/login">Get Started Free</Link>
              <Link className="btn why-btn-outline" to="/about/who-we-are">Meet Our Team</Link>
            </div>
          </section>

          <AboutNav />
        </div>
      </section>
    </main>
  );
}

export default WhyGradeUP;