import { Link } from "react-router-dom";
import AboutNav from "../components/AboutNav.jsx";
import "../css/who-we-are.css";

const team = [
  { initials: "AR", name: "Arta Kelmendi", role: "Product & UI/UX Lead", color: "", text: "Designs intuitive student dashboards and accessible, clear interfaces for every screen." },
  { initials: "DK", name: "Dardan Krasniqi", role: "Frontend Architect", color: "team-avatar-beige", text: "Builds responsive, interactive interfaces tailored for desktop and mobile browsers." },
  { initials: "EB", name: "Elena Berisha", role: "Backend & Data Lead", color: "team-avatar-green", text: "Architects secure gradebooks, role-based permissions, and reliable academic APIs." },
  { initials: "LG", name: "Luan Gashi", role: "Quality & Academic Review", color: "team-avatar-lavender", text: "Validates grading formulas, GPA calculations, and faculty workflows for accuracy." }
];

function WhoWeAre() {
  return (
    <main className="who-main">
      <section className="about-detail who-page">
        <div className="detail-blob detail-blob-one"></div>
        <div className="detail-blob detail-blob-two"></div>

        <div className="container">
          <div className="about-detail-header">
            <div>
              <span className="detail-kicker"><i className="bi bi-people-fill"></i> Our people</span>
              <h1>Built by people who understand the academic journey.</h1>
              <p>GradeUP is a collaborative project shaped by curiosity, practical thinking, and a shared commitment to making education easier to navigate.</p>
            </div>
            <Link className="detail-back" to="/about"><i className="bi bi-arrow-left"></i> Back to About Us</Link>
          </div>

          <div className="who-principles detail-section">
            <article className="who-principle">
              <i className="bi bi-people"></i>
              <h2>Student-First Empathy</h2>
              <p>Every feature is designed around real academic needs, helping students stay focused and organized.</p>
              <div><span>Principle 01</span><span>Human-Centered Design</span></div>
            </article>
            <article className="who-principle who-principle-featured">
              <i className="bi bi-code-slash"></i>
              <h2>Craftsmanship &amp; Precision</h2>
              <p>GradeUP is built with clean, responsive interfaces and reliable academic data structures.</p>
              <div><span>Principle 02</span><span>Clean Architecture</span></div>
            </article>
            <article className="who-principle">
              <i className="bi bi-globe2"></i>
              <h2>Open Collaboration</h2>
              <p>We connect students, professors, and teaching assistants through clear and transparent workflows.</p>
              <div><span>Principle 03</span><span>Connected Campus</span></div>
            </article>
          </div>

          <div className="team-section detail-section">
            <div className="team-heading">
              <div>
                <span className="detail-kicker">The builders</span>
                <h2>Meet the Core Team</h2>
              </div>
              <p>A multidisciplinary team combining design, development, academic research, and quality assurance.</p>
            </div>

            <div className="team-grid">
              {team.map((person) => (
                <article className="team-card" key={person.name}>
                  <div className={"team-avatar " + person.color}>{person.initials}</div>
                  <h3>{person.name}</h3>
                  <p className="team-role">{person.role}</p>
                  <p>{person.text}</p>
                </article>
              ))}
            </div>
          </div>

          <section className="journey-section detail-section">
            <h2>Our Journey So Far</h2>
            <div className="journey-grid">
              <article className="journey-phase">
                <span>Phase 01 &middot; Discovery</span>
                <h3>Identifying Campus Friction</h3>
                <p>Interviewed students and faculty to map the biggest bottlenecks in tracking coursework and exam results.</p>
              </article>
              <article className="journey-phase">
                <span>Phase 02 &middot; Prototyping</span>
                <h3>Designing GradeUP Core</h3>
                <p>Created a warm, calm, distraction-free visual system tailored for long study sessions and quick grade checks.</p>
              </article>
              <article className="journey-phase">
                <span>Phase 03 &middot; Launch</span>
                <h3>Built for Modern Universities</h3>
                <p>Delivering a unified platform where academic clarity empowers every student to reach their potential.</p>
              </article>
            </div>
          </section>

          <AboutNav />
        </div>
      </section>
    </main>
  );
}

export default WhoWeAre;