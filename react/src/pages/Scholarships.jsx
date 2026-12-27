import { useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import Panel from "../components/Panel.jsx";
import Toast from "../components/Toast.jsx";
import OpportunityCard from "../components/OpportunityCard.jsx";
import OpportunityDetails from "../components/OpportunityDetails.jsx";
import {
  applicationsKey,
  categories,
  opportunities,
  savedKey,
  statuses
} from "../data/opportunities.js";
import { readStorage, writeStorage } from "../utils/storage.js";
import { formatDate } from "../utils/dates.js";
import "../css/scholarships.css";

const featured = opportunities[0];

function findOpportunity(id) {
  return opportunities.find((item) => item.id === id);
}

function Scholarships() {
  const [saved, setSaved] = useState(() => readStorage(savedKey, []));
  const [applications, setApplications] = useState(() => readStorage(applicationsKey, []));
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("all");
  const [sort, setSort] = useState("deadline");
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const tracker = useRef(null);

  const query = search.trim().toLowerCase();
  const shown = opportunities.filter((item) => {
    const words = [item.title, item.organization, item.description, item.category, item.location];
    const matchesCategory = category === "all" || item.category === category;
    const matchesLocation = location === "all" || item.location === location;
    return matchesCategory && matchesLocation && words.join(" ").toLowerCase().includes(query);
  });
  shown.sort((a, b) => a[sort].localeCompare(b[sort]));

  function resetFilters() {
    setCategory("all");
    setSearch("");
    setLocation("all");
    setSort("deadline");
  }

  function toggleSaved(id) {
    const isSaved = saved.includes(id);
    const newList = isSaved ? saved.filter((savedId) => savedId !== id) : [...saved, id];
    setSaved(newList);
    writeStorage(savedKey, newList);
    setMessage(
      isSaved ? "Opportunity removed from saved items." : "Opportunity saved successfully."
    );
  }

  function saveApplications(newList) {
    setApplications(newList);
    writeStorage(applicationsKey, newList);
  }

  function trackApplication(id) {
    if (applications.some((item) => item.id === id)) {
      setMessage("This opportunity is already in your tracker.");
      return;
    }
    saveApplications([...applications, { id: id, status: "Interested" }]);
    setMessage("Opportunity added to your application tracker.");
    setSelected(null);
    tracker.current.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function changeStatus(id, status) {
    saveApplications(
      applications.map((item) => (item.id === id ? { ...item, status: status } : item))
    );
    setMessage("Application status updated.");
  }

  function removeApplication(id) {
    saveApplications(applications.filter((item) => item.id !== id));
    setMessage("Application removed from tracker.");
  }

  return (
    <DashboardLayout
      name="scholarships"
      title="Scholarships & Opportunities"
      footer="Demo opportunities · Always verify details with the official provider"
    >
      <PageHeading
        eyebrow="GROW YOUR FUTURE"
        title="Scholarships & Opportunities"
        text="Discover opportunities that help you learn, grow and move forward."
      >
        <a href="#opportunities" className="btn btn-primary">
          <i className="bi bi-compass"></i>
          Explore opportunities
        </a>
      </PageHeading>

      <section className="scholarship-banner">
        <div className="scholarship-banner-content">
          <span className="banner-label">
            <i className="bi bi-stars"></i>
            YOUR NEXT STEP STARTS HERE
          </span>
          <h2>Make your ambitions happen.</h2>
          <p>
            Find scholarships, internships and experiences designed to support your academic
            journey.
          </p>
          <a href="#opportunities" className="banner-link">
            Explore what's available
            <i className="bi bi-arrow-right"></i>
          </a>
        </div>
        <div className="banner-decoration">
          <div className="banner-icon-circle">
            <i className="bi bi-mortarboard"></i>
          </div>
          <span className="decoration-star star-one">✦</span>
          <span className="decoration-star star-two">✧</span>
        </div>
      </section>

      <section className="row g-3 scholarship-overview">
        <StatCard
          column="col-12 col-md-4"
          title="Available opportunities"
          value={opportunities.length}
          text="Explore your next possibility"
          icon="bi bi-globe2"
          color="icon-blue"
        />
        <StatCard
          column="col-12 col-md-4"
          title="Saved opportunities"
          value={saved.length}
          text="Your personal shortlist"
          icon="bi bi-bookmark-heart"
          color="icon-green"
        />
        <StatCard
          column="col-12 col-md-4"
          title="Tracked applications"
          value={applications.length}
          text="Keep track of your progress"
          icon="bi bi-send-check"
          color="icon-gold"
        />
      </section>

      <section className="scholarship-section" id="opportunities">
        <div className="panel-card">
          <div className="panel-heading opportunities-heading">
            <div>
              <p className="eyebrow">FIND YOUR OPPORTUNITY</p>
              <h2>Explore opportunities</h2>
            </div>
            <span className="result-count">
              {shown.length === 1 ? "1 opportunity" : shown.length + " opportunities"}
            </span>
          </div>

          <div className="opportunity-categories">
            <button
              className={category === "all" ? "category-btn active" : "category-btn"}
              type="button"
              onClick={() => setCategory("all")}
            >
              All opportunities
            </button>
            {Object.keys(categories).map((id) => (
              <button
                className={category === id ? "category-btn active" : "category-btn"}
                type="button"
                key={id}
                onClick={() => setCategory(id)}
              >
                <i className={categories[id].icon}></i>
                {categories[id].label}
              </button>
            ))}
          </div>

          <div className="opportunities-toolbar">
            <label className="opportunity-search">
              <i className="bi bi-search"></i>
              <input
                type="search"
                placeholder="Search opportunities..."
                aria-label="Search opportunities"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <select
              className="form-select opportunity-select"
              aria-label="Filter by location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            >
              <option value="all">All locations</option>
              <option>Kosovo</option>
              <option>Europe</option>
              <option>Remote</option>
            </select>
            <select
              className="form-select opportunity-select"
              aria-label="Sort opportunities"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="deadline">Sort: Deadline</option>
              <option value="title">Sort: A–Z</option>
              <option value="category">Sort: Category</option>
            </select>
          </div>

          <div className="featured-opportunity">
            <article className="featured-card">
              <div className="featured-card-content">
                <span className="featured-label">
                  <i className="bi bi-stars"></i>
                  FEATURED OPPORTUNITY
                </span>
                <h3>{featured.title}</h3>
                <p>{featured.description}</p>
                <div className="featured-details">
                  <span>
                    <i className="bi bi-building"></i>
                    {featured.organization}
                  </span>
                  <span>
                    <i className="bi bi-geo-alt"></i>
                    {featured.location}
                  </span>
                  <span>
                    <i className="bi bi-calendar3"></i>
                    {formatDate(featured.deadline)}
                  </span>
                </div>
              </div>
              <div className="featured-action">
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => setSelected(featured)}
                >
                  Explore opportunity
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </article>
          </div>

          <div className="opportunities-results-heading">
            <h3>All opportunities</h3>
            <span>Find the right fit for you</span>
          </div>
          <div className="opportunities-grid">
            {shown.map((item) => (
              <OpportunityCard
                key={item.id}
                item={item}
                saved={saved.includes(item.id)}
                onSave={() => toggleSaved(item.id)}
                onOpen={() => setSelected(item)}
              />
            ))}
          </div>

          {shown.length === 0 && (
            <div className="empty-state opportunities-empty">
              <i className="bi bi-search"></i>
              <h3>No opportunities found</h3>
              <p>Try changing your search or filters.</p>
              <button className="btn btn-outline" type="button" onClick={resetFilters}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="scholarship-section">
        <Panel
          eyebrow="YOUR SHORTLIST"
          title="Saved opportunities"
          action={<span className="section-counter">{saved.length} saved</span>}
        >
          <div className="saved-opportunities">
            {saved.length === 0 && (
              <div className="saved-empty">
                <i className="bi bi-bookmark"></i>
                <p>Your saved opportunities will appear here.</p>
              </div>
            )}
            {saved.map(findOpportunity).map((item) => (
              <div className="saved-item" key={item.id}>
                <div className="saved-item-info">
                  <strong>{item.title}</strong>
                  <small>
                    {categories[item.category].name} · {item.location} · Deadline{" "}
                    {formatDate(item.deadline)}
                  </small>
                </div>
                <div className="saved-item-actions">
                  <button
                    type="button"
                    aria-label="View saved opportunity"
                    onClick={() => setSelected(item)}
                  >
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                  <button
                    type="button"
                    aria-label="Remove saved opportunity"
                    onClick={() => toggleSaved(item.id)}
                  >
                    <i className="bi bi-bookmark-dash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="scholarship-section" ref={tracker}>
        <Panel
          eyebrow="STAY ORGANIZED"
          title="Application tracker"
          action={
            <span className="section-counter">
              {applications.length === 1 ? "1 application" : applications.length + " applications"}
            </span>
          }
        >
          <div className="application-table-wrapper">
            <table className="application-table">
              <thead>
                <tr>
                  <th>Opportunity</th>
                  <th>Category</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {applications.length === 0 && (
                  <tr>
                    <td colSpan="5" className="table-empty">
                      No applications tracked yet. Open an opportunity and select "Track
                      application" to add one.
                    </td>
                  </tr>
                )}
                {applications.map((application) => {
                  const item = findOpportunity(application.id);
                  return (
                    <tr key={item.id}>
                      <td>
                        <span className="application-name">{item.title}</span>
                      </td>
                      <td>{categories[item.category].name}</td>
                      <td>{formatDate(item.deadline)}</td>
                      <td>
                        <select
                          className="application-status"
                          aria-label="Application status"
                          value={application.status}
                          onChange={(event) => changeStatus(item.id, event.target.value)}
                        >
                          {statuses.map((status) => (
                            <option key={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button
                          className="application-remove"
                          type="button"
                          aria-label="Remove application"
                          onClick={() => removeApplication(item.id)}
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </section>

      {selected && (
        <OpportunityDetails
          item={selected}
          saved={saved.includes(selected.id)}
          onSave={() => toggleSaved(selected.id)}
          onTrack={() => trackApplication(selected.id)}
          onClose={() => setSelected(null)}
        />
      )}

      <Toast message={message} onClose={() => setMessage("")} />
    </DashboardLayout>
  );
}

export default Scholarships;
