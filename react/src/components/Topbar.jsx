import { Link } from "react-router-dom";

function Topbar(props) {
  const portal = props.portal;
  const today = new Date().toLocaleDateString("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return (
    <header className="topbar">
      <button
        className="icon-button mobile-menu-button"
        type="button"
        aria-label="Open navigation"
        aria-expanded={props.menuOpen}
        aria-controls="sidebar"
        onClick={props.onMenuClick}
      >
        <i className="bi bi-list"></i>
      </button>
      <div className="breadcrumb-line">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right"></i>
        <span>{props.title}</span>
      </div>
      <div className="topbar-actions">
        <span className="topbar-date">{today}</span>
        <button
          className="icon-button notification-button"
          type="button"
          aria-label="Notifications"
          onClick={props.onBellClick}
        >
          <i className="bi bi-bell"></i>
          <span className="notification-dot"></span>
        </button>
        <details className="profile-menu">
          <summary>
            <span className="avatar">{portal.initials}</span>
            <span className="profile-name">
              {portal.name}
              <small>{portal.role}</small>
            </span>
            <i className="bi bi-chevron-down"></i>
          </summary>
          <div className="profile-popover">
            <Link to={portal.profile}>My profile</Link>
            <Link to={portal.settings}>Settings</Link>
            <Link to="/login">Log out</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export default Topbar;