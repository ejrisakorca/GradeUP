import { NavLink } from "react-router-dom";

function AboutNav() {
  return (
    <nav className="detail-nav">
      <NavLink to="/about/who-we-are">Who We Are</NavLink>
      <NavLink to="/about/our-mission">Our Mission</NavLink>
      <NavLink to="/about/our-vision">Our Vision</NavLink>
      <NavLink to="/about/why-gradeup">Why GradeUP?</NavLink>
    </nav>
  );
}

export default AboutNav;
