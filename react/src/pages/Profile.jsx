import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import Panel from "../components/Panel.jsx";
import Toast from "../components/Toast.jsx";
import { readStorage, writeStorage } from "../utils/storage.js";
import "../css/profile.css";

const profileKey = "gradeup.profile.v1";
const domain = "@student.uni-pr.edu";

const sampleProfile = {
  email: "era.krasniqi@student.uni-pr.edu",
  phone: "",
  address: "Prishtina",
  notifications: "all"
};

function Profile() {
  const [profile, setProfile] = useState(() => readStorage(profileKey, sampleProfile));
  const [values, setValues] = useState(profile);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newProfile = {
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      address: values.address.trim(),
      notifications: values.notifications
    };

    if (!newProfile.email.endsWith(domain)) {
      setError("Use an email ending in " + domain);
      return;
    }

    setError("");
    if (writeStorage(profileKey, newProfile)) {
      setProfile(newProfile);
      setValues(newProfile);
      setMessage("Profile saved.");
    }
  }

  return (
    <DashboardLayout name="profile" title="Profile">
      <PageHeading
        eyebrow="STUDENT ACCOUNT"
        title="My Profile"
        text="View your details and update your contact information."
      />

      <div className="profile-layout">
        <section className="panel-card profile-card">
          <div className="profile-avatar">EK</div>
          <h2>Era Krasniqi</h2>
          <p>Computer Science · Semester 4</p>
          <span className="status-pill status-present">Active student</span>
          <ul className="profile-info">
            <li>
              <i className="bi bi-person-badge"></i>
              <span>GU-2026-184</span>
            </li>
            <li>
              <i className="bi bi-envelope"></i>
              <span>{profile.email}</span>
            </li>
            <li>
              <i className="bi bi-telephone"></i>
              <span>{profile.phone || "—"}</span>
            </li>
            <li>
              <i className="bi bi-geo-alt"></i>
              <span>{profile.address || "—"}</span>
            </li>
          </ul>
        </section>

        <Panel eyebrow="PERSONAL INFORMATION" title="Edit profile">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <label className="form-field">
                Email
                <input
                  name="email"
                  type="email"
                  maxLength="120"
                  required
                  value={values.email}
                  onChange={handleChange}
                />
              </label>
              <label className="form-field">
                Phone
                <input
                  name="phone"
                  type="tel"
                  maxLength="30"
                  placeholder="Optional"
                  value={values.phone}
                  onChange={handleChange}
                />
              </label>
              <label className="form-field">
                Address
                <input
                  name="address"
                  maxLength="80"
                  placeholder="Optional"
                  value={values.address}
                  onChange={handleChange}
                />
              </label>
              <label className="form-field">
                Notifications
                <select name="notifications" value={values.notifications} onChange={handleChange}>
                  <option value="all">All notifications</option>
                  <option value="important">Important only</option>
                  <option value="none">Off</option>
                </select>
              </label>
            </div>
            <p className="form-error" role="alert">
              {error}
            </p>
            <div className="profile-actions">
              <button className="btn btn-primary" type="submit">
                Save changes
              </button>
            </div>
          </form>
        </Panel>
      </div>

      <Toast message={message} onClose={() => setMessage("")} />
    </DashboardLayout>
  );
}

export default Profile;