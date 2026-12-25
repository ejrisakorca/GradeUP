import { Link, NavLink } from "react-router-dom";

const mainLinks = [
  { to: "/dashboard", label: "Dashboard", icon: "bi bi-grid-1x2-fill" },
  { to: "/calendar", label: "Calendar", icon: "bi bi-calendar3" },
  { to: "/assignments", label: "Assignments", icon: "bi bi-journal-check" },
  { to: "/grades", label: "Grades", icon: "bi bi-bar-chart-line" },
  { to: "/attendance", label: "Attendance", icon: "bi bi-check2-circle" }
];

const accountLinks = [
  { to: "/profile", label: "Profile", icon: "bi bi-person" },
  { to: "/settings", label: "Settings", icon: "bi bi-gear" }
];

function SideLinks(props) {
  return (
    <nav className="sidebar-nav">
      {props.links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => (isActive ? "side-link is-active" : "side-link")}
          onClick={props.onClose}
        >
          <i className={link.icon}></i>
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}

function Sidebar(props) {
  return (
    <aside className="sidebar" id="sidebar" aria-label="Main navigation">
      <Link className="brand" to="/">
        <i className="bi bi-mortarboard-fill"></i>
        <span>
          Grade<span>UP</span>
        </span>
      </Link>
      <p className="sidebar-caption">STUDENT PORTAL</p>
      <SideLinks links={mainLinks} onClose={props.onClose} />
      <p className="sidebar-caption sidebar-caption-lower">ACCOUNT</p>
      <SideLinks links={accountLinks} onClose={props.onClose} />
      <div className="sidebar-bottom">
        <div className="sidebar-student">
          <span className="avatar avatar-small">EK</span>
          <span>
            <strong>Era Krasniqi</strong>
            <small>Student account</small>
          </span>
        </div>
        <Link className="side-link logout-link" to="/login">
          <i className="bi bi-box-arrow-left"></i>Logout
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
