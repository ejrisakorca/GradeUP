import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import RoleCard from "../components/RoleCard.jsx";
import { readStorage } from "../utils/storage.js";
import "../css/login.css";

const roles = {
  student: {
    domain: "@student.uni-pr.edu",
    email: "student@student.uni-pr.edu",
    title: "Student Login",
    path: "",
    settingsKey: "gradeup.settings.v1"
  },
  teacher: {
    domain: "@uni-pr.edu",
    email: "professor@uni-pr.edu",
    title: "Professor Login",
    path: "/professor",
    settingsKey: "gradeup.professor.settings.v1"
  }
};

const sharedPages = ["dashboard", "calendar", "assignments", "grades", "attendance", "profile"];

const pages = {
  student: [...sharedPages, "timer", "study-materials"],
  teacher: [...sharedPages, "classes", "students", "announcements"]
};

function Login() {
  const [role, setRole] = useState("");
  const [showReset, setShowReset] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [resetMessage, setResetMessage] = useState({ text: "", type: "" });
  const passwordInput = useRef(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const fromWhy = searchParams.get("from") === "why-gradeup";
  const backText = fromWhy ? "Back to Why GradeUP" : "Back to home";

  useEffect(() => {
    const linkRole = searchParams.get("role");
    if (linkRole === "student" || linkRole === "teacher") chooseRole(linkRole);
  }, []);

  useEffect(() => {
    if (role) passwordInput.current.focus();
  }, [role]);

  function chooseRole(newRole) {
    setRole(newRole);
    setEmail(roles[newRole].email);
    setShowReset(false);
    setMessage("");
  }

  function handleLogin(event) {
    event.preventDefault();
    const domain = roles[role].domain;

    if (!email.trim().toLowerCase().endsWith(domain)) {
      setMessage("Use an email ending in " + domain);
      return;
    }
    if (password.length < 8) {
      setMessage("Password must have at least 8 characters.");
      return;
    }

    const next = searchParams.get("next");
    const settings = readStorage(roles[role].settingsKey, { startPage: "dashboard" });
    let page = "dashboard";
    if (pages[role].includes(settings.startPage)) page = settings.startPage;
    if (pages[role].includes(next)) page = next;
    navigate(roles[role].path + "/" + page);
  }

  function openReset(event) {
    event.preventDefault();
    setResetEmail(email);
    setResetMessage({ text: "", type: "" });
    setShowReset(true);
  }

  function closeReset(event) {
    event.preventDefault();
    setShowReset(false);
  }

  function handleReset(event) {
    event.preventDefault();

    if (!resetEmail.trim().toLowerCase().endsWith(roles[role].domain)) {
      setResetMessage({ text: "Enter a valid email for your role.", type: "error" });
      return;
    }
    setResetMessage({ text: "Contact your school to reset your password.", type: "success" });
  }

  return (
    <div className="login-body">
      <main className="login-page">
        <Link
          to={fromWhy ? "/about/why-gradeup" : "/"}
          className="back-home"
          aria-label={backText}
          title={backText}
        >
          <i className="bi bi-arrow-left"></i>
        </Link>
        <div className="blob blob-top"></div>
        <div className="blob blob-bottom"></div>

        <section className="login-box">
          <i className="bi bi-mortarboard-fill login-logo"></i>
          <h1>GradeUP</h1>
          <p className="text-muted">Learn. Track. Achieve.</p>

          <h2>Choose Your Role</h2>
          <div className="role-options">
            <RoleCard
              icon="bi bi-mortarboard-fill"
              title="Student"
              text="Access your dashboard"
              selected={role === "student"}
              onClick={() => chooseRole("student")}
            />
            <RoleCard
              icon="bi bi-people-fill"
              title="Professor"
              text="Manage your courses and students"
              selected={role === "teacher"}
              onClick={() => chooseRole("teacher")}
            />
          </div>

          <form
            className="login-form"
            style={{ display: role && !showReset ? "block" : "none" }}
            onSubmit={handleLogin}
          >
            <h2>{role ? roles[role].title : "Login"}</h2>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="text"
                id="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                required
                minLength="8"
                ref={passwordInput}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="form-options">
              <div className="form-check">
                <input type="checkbox" id="remember" />{" "}
                <label htmlFor="remember">Remember me</label>
              </div>
              <a href="#" className="forgot-link" onClick={openReset}>
                Forgot password?
              </a>
            </div>

            <p className="form-message error">{message}</p>

            <button type="submit" className="btn btn-primary login-btn">
              Login <i className="bi bi-arrow-right"></i>
            </button>
          </form>

          <form
            className="login-form"
            style={{ display: showReset ? "block" : "none" }}
            onSubmit={handleReset}
          >
            <h2>Reset Password</h2>
            <p className="text-muted small">
              Write your email and we will send you a link to create a new password.
            </p>

            <div className="form-group">
              <label htmlFor="reset-email">Email</label>
              <input
                type="text"
                id="reset-email"
                required
                value={resetEmail}
                onChange={(event) => setResetEmail(event.target.value)}
              />
            </div>

            <p className={"form-message " + resetMessage.type}>{resetMessage.text}</p>

            <button type="submit" className="btn btn-primary login-btn">
              Send reset link
            </button>

            <a href="#" className="back-link" onClick={closeReset}>
              <i className="bi bi-arrow-left"></i>Back to login
            </a>
          </form>

          <p className="text-muted small">Don't have an account? Contact your school.</p>
        </section>
      </main>
    </div>
  );
}

export default Login;
