import { useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import Panel from "../components/Panel.jsx";
import { readStorage, writeStorage } from "../utils/storage.js";
import "../css/professor-announcements.css";

const announcementsKey = "gradeup-announcements";
const emptyForm = { title: "", className: "All Students", message: "" };

function ProfessorAnnouncements() {
  const [announcements, setAnnouncements] = useState(() => readStorage(announcementsKey, []));
  const [values, setValues] = useState(emptyForm);
  const [editId, setEditId] = useState("");
  const [search, setSearch] = useState("");
  const form = useRef(null);

  const query = search.toLowerCase().trim();
  const forClasses = announcements.filter((item) => item.className !== "All Students");
  const shown = announcements.filter((item) => {
    const text = (item.title + " " + item.message + " " + item.className).toLowerCase();
    return text.includes(query);
  });

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function clearForm() {
    setValues(emptyForm);
    setEditId("");
  }

  function save(newList) {
    setAnnouncements(newList);
    if (!writeStorage(announcementsKey, newList)) {
      window.alert("Could not save announcements in browser storage.");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const announcement = {
      id: editId || Date.now().toString(),
      title: values.title.trim(),
      className: values.className,
      message: values.message.trim(),
      date: new Date().toLocaleString()
    };

    if (!announcement.title || !announcement.message) {
      window.alert("Please complete all required fields.");
      return;
    }

    if (editId) {
      save(announcements.map((item) => (item.id === editId ? announcement : item)));
    } else {
      save([announcement, ...announcements]);
    }
    clearForm();
  }

  function editAnnouncement(item) {
    setEditId(item.id);
    setValues({ title: item.title, className: item.className, message: item.message });
    form.current.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function deleteAnnouncement(id) {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;
    save(announcements.filter((item) => item.id !== id));
    if (id === editId) clearForm();
  }

  return (
    <DashboardLayout professor name="professor-announcements" title="Announcements">
      <PageHeading
        eyebrow="COMMUNICATION CENTER"
        title="Announcements"
        text="Share important updates and information with your students."
      />

      <section className="announcement-stats">
        <StatCard
          column="announcement-stat"
          title="Total announcements"
          value={announcements.length}
          text="Published announcements"
          icon="bi bi-megaphone"
          color="icon-blue"
        />
        <StatCard
          column="announcement-stat"
          title="Class announcements"
          value={forClasses.length}
          text="Specific class updates"
          icon="bi bi-people"
          color="icon-green"
        />
      </section>

      <section className="announcement-layout">
        <Panel
          className="announcement-form-card"
          eyebrow="NEW UPDATE"
          title="Create announcement"
          action={<i className="bi bi-pencil-square announcement-heading-icon"></i>}
        >
          <form className="announcement-form" ref={form} onSubmit={handleSubmit}>
            <label>
              Announcement title
              <input
                type="text"
                name="title"
                placeholder="Enter announcement title"
                maxLength="100"
                required
                value={values.title}
                onChange={handleChange}
              />
            </label>
            <label>
              Select class
              <select name="className" value={values.className} onChange={handleChange}>
                <option>All Students</option>
                <option>Computer Science</option>
                <option>Software Engineering</option>
                <option>Mathematics</option>
              </select>
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows="5"
                maxLength="1000"
                placeholder="Write your announcement here..."
                required
                value={values.message}
                onChange={handleChange}
              ></textarea>
            </label>
            <div className="announcement-form-actions">
              <button type="button" className="btn btn-quiet" onClick={clearForm}>
                Clear
              </button>
              <button type="submit" className="btn btn-primary">
                <i className={editId ? "bi bi-check-lg" : "bi bi-send"}></i>
                {editId ? "Update announcement" : "Publish announcement"}
              </button>
            </div>
          </form>
        </Panel>

        <Panel
          className="announcement-list-card"
          eyebrow="COMMUNICATION HISTORY"
          title="Published announcements"
        >
          <div className="announcement-filter">
            <i className="bi bi-search"></i>
            <input
              type="search"
              placeholder="Search announcements..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {shown.map((item) => (
            <article className="announcement-item" key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.message}</p>
              <div className="announcement-meta">
                <span className="announcement-class">{item.className}</span>
                <span className="announcement-date">{item.date}</span>
                <div className="announcement-actions">
                  <button
                    type="button"
                    className="announcement-edit"
                    onClick={() => editAnnouncement(item)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="announcement-delete"
                    onClick={() => deleteAnnouncement(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}

          {shown.length === 0 && (
            <div className="announcement-empty">
              <i className="bi bi-megaphone"></i>
              <p>
                {query ? "No matching announcements found." : "No announcements published yet."}
              </p>
            </div>
          )}
        </Panel>
      </section>
    </DashboardLayout>
  );
}

export default ProfessorAnnouncements;