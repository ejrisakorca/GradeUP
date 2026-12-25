import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import PageHeading from "../components/PageHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import SearchField from "../components/SearchField.jsx";
import EmptyState from "../components/EmptyState.jsx";
import TabButtons from "../components/TabButtons.jsx";
import AssignmentForm from "../components/AssignmentForm.jsx";
import AssignmentDetails from "../components/AssignmentDetails.jsx";
import { assignmentsKey, sampleAssignments } from "../data/assignments.js";
import { dateKey, readStorage, writeStorage } from "../utils/storage.js";
import { formatDate } from "../utils/dates.js";
import "../css/assignments.css";

const tabs = [
  { id: "all", label: "All" },
  { id: "upcoming", label: "Upcoming" },
  { id: "pending", label: "Pending" },
  { id: "completed", label: "Completed" },
  { id: "overdue", label: "Overdue" }
];

const today = dateKey(new Date());
const nextWeek = new Date();
nextWeek.setDate(nextWeek.getDate() + 7);
const weekEnd = dateKey(nextWeek);

function getStatus(item) {
  if (item.status === "completed") return "completed";
  if (item.due < today) return "overdue";
  return "pending";
}

function matchesTab(item, tab) {
  if (tab === "all") return true;
  if (tab === "upcoming") return getStatus(item) === "pending" && item.due <= weekEnd;
  return getStatus(item) === tab;
}

function Assignments() {
  const [assignments, setAssignments] = useState(() =>
    readStorage(assignmentsKey, sampleAssignments)
  );
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [openWindow, setOpenWindow] = useState("");
  const [selected, setSelected] = useState(null);

  const pending = assignments.filter((item) => getStatus(item) === "pending").length;
  const completed = assignments.filter((item) => getStatus(item) === "completed").length;
  const overdue = assignments.filter((item) => getStatus(item) === "overdue").length;
  const percent = assignments.length ? Math.round((completed / assignments.length) * 100) : 0;
  const subjects = [...new Set(assignments.map((item) => item.subject))];

  const shown = assignments.filter((item) => {
    const text = (item.title + " " + item.subject).toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase().trim());
    const matchesSubject = subject === "all" || item.subject === subject;
    return matchesTab(item, tab) && matchesSearch && matchesSubject;
  });

  function save(newList) {
    setAssignments(newList);
    writeStorage(assignmentsKey, newList);
  }

  function closeWindow() {
    setOpenWindow("");
  }

  function openForm(item) {
    setSelected(item);
    setOpenWindow("form");
  }

  function openDetails(item) {
    setSelected(item);
    setOpenWindow("details");
  }

  function saveAssignment(newItem) {
    if (selected) {
      save(assignments.map((item) => (item.id === newItem.id ? newItem : item)));
    } else {
      save([...assignments, newItem]);
    }
    closeWindow();
  }

  function toggleDone(id) {
    save(
      assignments.map((item) => {
        if (item.id !== id) return item;
        return { ...item, status: item.status === "completed" ? "pending" : "completed" };
      })
    );
  }

  function deleteAssignment() {
    if (!window.confirm("Delete this assignment?")) return;
    save(assignments.filter((item) => item.id !== selected.id));
    closeWindow();
  }

  return (
    <DashboardLayout name="assignments" title="Assignments">
      <PageHeading
        eyebrow="STAY ON TOP OF YOUR WORK"
        title="My Assignments"
        text="Organize your coursework, manage deadlines, and stay on track."
      >
        <button className="btn btn-primary" type="button" onClick={() => openForm(null)}>
          <i className="bi bi-plus-lg"></i>
          Add assignment
        </button>
      </PageHeading>

      <section className="row g-3 overview-cards">
        <StatCard
          title="Total assignments"
          value={assignments.length}
          text="All coursework"
          icon="bi bi-journal-text"
          color="icon-green"
        />
        <StatCard
          title="Pending"
          value={pending}
          text="Still to complete"
          icon="bi bi-hourglass-split"
          color="icon-blue"
        />
        <StatCard
          title="Completed"
          value={completed}
          text="Nice work, keep going"
          icon="bi bi-check2-circle"
          color="icon-lavender"
        />
        <StatCard
          title="Overdue"
          value={overdue}
          text="Needs your attention"
          icon="bi bi-exclamation-circle"
          color="icon-red"
        />
      </section>

      <section className="panel-card assignment-progress-panel">
        <div>
          <p className="eyebrow">COURSEWORK PROGRESS</p>
          <h2>{percent}% complete</h2>
          <p className="text-muted mb-0">Every finished task moves you forward.</p>
        </div>
        <div className="progress-track progress-track-large">
          <span style={{ width: percent + "%" }}></span>
        </div>
      </section>

      <section className="panel-card assignment-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">YOUR COURSEWORK</p>
            <h2>Assignment list</h2>
          </div>
          <span className="result-count">{shown.length} assignments</span>
        </div>

        <div className="assignment-filters">
          <TabButtons
            className="filter-tabs"
            activeClass="is-selected"
            tabs={tabs}
            selected={tab}
            onSelect={setTab}
          />
          <div className="filter-inputs">
            <SearchField
              placeholder="Search title or subject"
              value={search}
              onChange={setSearch}
            />
            <select
              className="form-select"
              aria-label="Filter by subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
            >
              <option value="all">All subjects</option>
              {subjects.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="table-responsive assignment-table-wrap">
          <table className="table assignment-table">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Teacher</th>
                <th>Assigned</th>
                <th>Due date</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Done</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {shown.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="assignment-title-cell">
                      <strong>{item.title}</strong>
                      <small>{item.subject}</small>
                    </div>
                  </td>
                  <td data-label="Teacher">{item.teacher}</td>
                  <td data-label="Assigned">{formatDate(item.assigned)}</td>
                  <td data-label="Due date">{formatDate(item.due)}</td>
                  <td data-label="Priority">{item.priority}</td>
                  <td data-label="Status">{getStatus(item)}</td>
                  <td data-label="Done">
                    <input
                      type="checkbox"
                      aria-label="Mark complete"
                      checked={item.status === "completed"}
                      onChange={() => toggleDone(item.id)}
                    />
                  </td>
                  <td>
                    <button type="button" data-view={item.id} onClick={() => openDetails(item)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {shown.length === 0 && (
          <EmptyState
            icon="bi bi-journal-x"
            title="No assignments found"
            text="Try changing your search or filters, or add a new assignment."
          />
        )}
      </section>

      {openWindow === "form" && (
        <AssignmentForm item={selected} onSave={saveAssignment} onClose={closeWindow} />
      )}

      {openWindow === "details" && (
        <AssignmentDetails
          item={selected}
          onClose={closeWindow}
          onEdit={() => openForm(selected)}
          onDelete={deleteAssignment}
          onToggle={() => {
            toggleDone(selected.id);
            closeWindow();
          }}
        />
      )}
    </DashboardLayout>
  );
}

export default Assignments;