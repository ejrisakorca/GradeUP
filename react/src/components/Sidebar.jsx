import { Link, NavLink } from "react-router-dom";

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
  const portal = props.portal;

  const accountLinks = [
    { to: portal.profile, label: "Profile", icon: "bi bi-person" },
    { to: portal.settings, label: "Settings", icon: "bi bi-gear" }
  ];

  return (
    <aside className="sidebar" id="sidebar" aria-label={portal.navLabel}>
      <Link className="brand" to="/">
        <i className="bi bi-mortarboard-fill"></i>
        <span>
          Grade<span>UP</span>
        </span>
      </Link>
      <p className="sidebar-caption">{portal.caption}</p>
      <SideLinks links={portal.links} onClose={props.onClose} />
      <p className="sidebar-caption sidebar-caption-lower">ACCOUNT</p>
      <SideLinks links={accountLinks} onClose={props.onClose} />
      <div className="sidebar-bottom">
        <div className="sidebar-student">
          <span className="avatar avatar-small">{portal.initials}</span>
          <span>
            <strong>{portal.name}</strong>
            <small>{portal.account}</small>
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