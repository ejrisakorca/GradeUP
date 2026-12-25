import { Link } from "react-router-dom";
import "../css/about.css";

const items = [
  {
    title: "Who We Are",
    text: "A team of passionate developers focused on better education.",
    icon: "bi bi-calendar3",
    link: "/about/who-we-are"
  },
  {
    title: "Our Mission",
    text: "To simplify academic management and support student success.",
    icon: "bi bi-bullseye",
    link: "/about/our-mission"
  },
  {
    title: "Our Vision",
    text: "A smarter, more connected learning environment for everyone.",
    icon: "bi bi-eye",
    link: "/about/our-vision"
  },
  {
    title: "Why GradeUP?",
    text: "Because your education matters.",
    icon: "bi bi-heart",
    link: "/about/why-gradeup"
  }
];

function About() {
  return (
    <main>
      <section className="about">
        <div className="blob about-blob-beige"></div>
        <div className="blob about-blob-blue"></div>

        <div className="container">
          <div className="about-text">
            <h1>About GradeUP</h1>
            <p>
              An academic management platform designed to make educational information easier to
              access and manage.
            </p>
            <ul className="about-list">
              {items.map((item) => (
                <li key={item.title}>
                  <Link to={item.link} className="about-list-link">
                    <i className={item.icon}></i>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-image">
            <img src="/img/students_studying.jpg" alt="Students studying in a library" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
