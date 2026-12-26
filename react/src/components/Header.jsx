import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={menuOpen ? "site-header menu-open" : "site-header"}>
      <div className="container nav-wrapper">
        <Link to="/" className="logo">
          <i className="bi bi-mortarboard-fill"></i> GradeUP
        </Link>
        <nav>
          <ul className="nav-links" onClick={() => setMenuOpen(false)}>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/about">About Us</NavLink>
            </li>
            <li>
              <NavLink to="/features">Features</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </nav>
        <Link to="/login" className="btn btn-primary">
          Login
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className="bi bi-list"></i>
        </button>
      </div>
    </header>
  );
}

export default Header;
