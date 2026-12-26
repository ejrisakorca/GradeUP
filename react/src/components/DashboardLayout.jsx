import { useEffect, useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";
import Toast from "./Toast.jsx";
import { professorPortal, studentPortal } from "../data/portals.js";
import "../css/dashboard.css";
import "../css/professor.css";

function DashboardLayout(props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const portal = props.professor ? professorPortal : studentPortal;

  let className = "dashboard-app page-" + props.name;
  if (props.professor) className += " professor-app";
  if (menuOpen) className += " sidebar-open";

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className={className}>
      <div className="sidebar-backdrop" onClick={() => setMenuOpen(false)}></div>
      <Sidebar portal={portal} onClose={() => setMenuOpen(false)} />

      <main className="dashboard-main">
        <Topbar
          portal={portal}
          title={props.title}
          menuOpen={menuOpen}
          onMenuClick={() => setMenuOpen(!menuOpen)}
          onBellClick={() => setMessage("You're all caught up.")}
        />
        <div className="page-content">
          {props.children}
          <footer className="dashboard-footer">
            {portal.footer}
            <span>{props.footer || "Demo data · Not connected to school records"}</span>
          </footer>
        </div>
      </main>

      <Toast message={message} onClose={() => setMessage("")} />
    </div>
  );
}

export default DashboardLayout;