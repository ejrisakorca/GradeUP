import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import MaterialCard from "../components/MaterialCard.jsx";
import UploadForm from "../components/UploadForm.jsx";
import { deleteMaterial, getMaterials } from "../utils/materials.js";
import "../css/study-materials.css";

function StudyMaterials() {
  const [materials, setMaterials] = useState([]);
  const [status, setStatus] = useState("loading");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const query = search.trim().toLowerCase();
  const shown = materials.filter((item) => {
    const words = [item.title, item.fileName, item.subject, item.description];
    const matchesSubject = subject === "all" || item.subject === subject;
    return matchesSubject && words.join(" ").toLowerCase().includes(query);
  });

  let emptyTitle = "Your library is ready";
  let emptyText =
    "You haven't uploaded any study materials yet. Add your first PDF, document, presentation or image to get started.";
  if (status === "error") {
    emptyTitle = "Your library could not be opened";
    emptyText = "Your browser does not support local file storage.";
  } else if (materials.length > 0) {
    emptyTitle = "No materials found";
    emptyText = "Try another search or choose a different subject filter.";
  }

  async function loadMaterials() {
    try {
      setMaterials(await getMaterials());
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    loadMaterials();
  }, []);

  function handleSaved() {
    setShowForm(false);
    loadMaterials();
  }

  async function removeMaterial(item) {
    if (!window.confirm('Remove "' + item.title + '" from your study library?')) return;
    await deleteMaterial(item.id);
    loadMaterials();
  }

  return (
    <DashboardLayout
      name="study-materials"
      title="Study Materials"
      footer="Your personal space to learn and grow."
    >
      <PageHeading
        eyebrow="YOUR LEARNING LIBRARY"
        title={
          <>
            Study Materials <span>✦</span>
          </>
        }
        text="Keep your lecture notes, presentations and useful documents in one place."
      >
        <button className="btn btn-primary" type="button" onClick={() => setShowForm(true)}>
          <i className="bi bi-cloud-arrow-up"></i>
          Upload material
        </button>
      </PageHeading>

      <section className="materials-summary">
        <div className="materials-summary-icon">
          <i className="bi bi-folder2-open"></i>
        </div>
        <div>
          <strong>{materials.length}</strong>
          <span>materials in your library</span>
        </div>
        <div className="summary-divider"></div>
        <div className="materials-summary-copy">
          <strong>Your personal study space</strong>
          <span>Upload files and find them whenever you need them.</span>
        </div>
      </section>

      <section className="materials-toolbar">
        <label className="materials-search">
          <i className="bi bi-search"></i>
          <input
            type="search"
            placeholder="Search by title, subject or file name..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label className="filter-select-wrap">
          <i className="bi bi-funnel"></i>
          <select
            aria-label="Filter by subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          >
            <option value="all">All subjects</option>
            <option>Mathematics</option>
            <option>Physics</option>
            <option>Computer Science</option>
            <option>English</option>
            <option>Other</option>
          </select>
        </label>
      </section>

      <section className="materials-content">
        <div className="materials-section-heading">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h2>All materials</h2>
          </div>
          <span>{shown.length === 1 ? "1 file" : shown.length + " files"}</span>
        </div>

        <div className="materials-grid">
          {shown.map((item) => (
            <MaterialCard item={item} key={item.id} onDelete={() => removeMaterial(item)} />
          ))}
        </div>

        {status !== "loading" && shown.length === 0 && (
          <div className="materials-empty">
            <span className="empty-icon">
              <i className="bi bi-journal-plus"></i>
            </span>
            <h3>{emptyTitle}</h3>
            <p>{emptyText}</p>
            {status === "ready" && materials.length === 0 && (
              <button className="btn btn-primary" type="button" onClick={() => setShowForm(true)}>
                <i className="bi bi-plus-lg"></i>
                Add your first material
              </button>
            )}
          </div>
        )}
      </section>

      {showForm && <UploadForm onSaved={handleSaved} onClose={() => setShowForm(false)} />}
    </DashboardLayout>
  );
}

export default StudyMaterials;