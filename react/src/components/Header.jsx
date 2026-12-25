import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        <Link to="/" className="logo">
          <i className="bi bi-mortarboard-fill"></i> GradeUP
        </Link>
        <nav>
          <ul className="nav-links">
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
      </div>
    </header>
  );
}

export default Header;
