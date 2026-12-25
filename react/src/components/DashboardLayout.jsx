import { useEffect, useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";
import Toast from "./Toast.jsx";
import "../css/dashboard.css";

function DashboardLayout(props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className={"dashboard-app page-" + props.name + (menuOpen ? " sidebar-open" : "")}>
      <div className="sidebar-backdrop" onClick={() => setMenuOpen(false)}></div>
      <Sidebar onClose={() => setMenuOpen(false)} />

      <main className="dashboard-main">
        <Topbar
          title={props.title}
          menuOpen={menuOpen}
          onMenuClick={() => setMenuOpen(!menuOpen)}
          onBellClick={() => setMessage("You're all caught up.")}
        />
        <div className="page-content">
          {props.children}
          <footer className="dashboard-footer">
            GradeUP student portal
            <span>Demo data · Not connected to school records</span>
          </footer>
        </div>
      </main>

      <Toast message={message} onClose={() => setMessage("")} />
    </div>
  );
}

export default DashboardLayout;
