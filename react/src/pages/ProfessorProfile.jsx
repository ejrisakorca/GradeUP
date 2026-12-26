import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import Panel from "../components/Panel.jsx";
import { professorProfileKey, sampleProfessorProfile } from "../data/professor.js";
import { readStorage } from "../utils/storage.js";

function ProfessorProfile() {
  const profile = readStorage(professorProfileKey, sampleProfessorProfile);

  return (
    <DashboardLayout professor name="professor-profile" title="Profile">
      <PageHeading
        eyebrow="ACCOUNT SETTINGS"
        title="My Profile"
        text="Update your contact details and teaching preferences."
      />

      <div className="profile-page-layout">
        <section className="profile-identity panel-card">
          <div className="profile-avatar-large">PA</div>
          <h2>{profile.name}</h2>
          <p>{profile.title}</p>
          <span className="status-pill status-green">Active account</span>
          <hr />
          <p>
            <i className="bi bi-envelope"></i>
            <span>{profile.email}</span>
          </p>
          <p>
            <i className="bi bi-telephone"></i>
            <span>{profile.phone}</span>
          </p>
          <p>
            <i className="bi bi-geo-alt"></i>
            <span>{profile.office}</span>
          </p>
        </section>

        <Panel className="profile-settings" eyebrow="PERSONAL INFORMATION" title="Edit profile">
          <form>
            <div className="form-grid">
              <label className="form-field">
                Full name
                <input required maxLength="80" />
              </label>
              <label className="form-field">
                Title / subject
                <input required maxLength="80" />
              </label>
              <label className="form-field">
                Email
                <input type="email" required maxLength="120" />
              </label>
              <label className="form-field">
                Phone
                <input type="tel" maxLength="30" />
              </label>
              <label className="form-field">
                Office / room
                <input maxLength="60" />
              </label>
              <label className="form-field">
                Notifications
                <select>
                  <option value="all">All notifications</option>
                  <option value="important">Important only</option>
                  <option value="none">Off</option>
                </select>
              </label>
            </div>
            <p className="form-error"></p>
            <div className="profile-save-row">
              <span></span>
              <button className="btn btn-primary" type="submit">
                Save changes
              </button>
            </div>
          </form>
        </Panel>
      </div>
    </DashboardLayout>
  );
}

export default ProfessorProfile;