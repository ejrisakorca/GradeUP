import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import Panel from "../components/Panel.jsx";
import SearchField from "../components/SearchField.jsx";
import EmptyState from "../components/EmptyState.jsx";
import GradeCalculator from "../components/GradeCalculator.jsx";
import "../css/grades.css";

const subjects = [
    { name: "Mathematics", teacher: "Dr. Arben Hoxha", first: 8, second: 7, work: 9 },
    { name: "Physics", teacher: "Dr. Luan Berisha", first: 5, second: 6, work: 5 },
    { name: "Computer Science", teacher: "Prof. Elira Berisha", first: 10, second: 9, work: 10 },
    { name: "English", teacher: "Ms. Mira Gashi", first: 9, second: null, work: 9 }
];

function finalGrade(subject) {
    if (subject.second === null) return null;
    return Math.round(subject.first * 0.3 + subject.second * 0.3 + subject.work * 0.4);
}

function GradeRow(props) {
    const subject = props.subject;
    const grade = finalGrade(subject);
    let status = "Passed";
    if (grade === null) status = "In progress";
    else if (grade < 6) status = "Failed";
    const statusClass = status === "In progress" ? "progress" : status.toLowerCase();

    return (
        <tr className="grade-subject-row">
            <td data-label="Subject">
                <strong>{subject.name}</strong>
            </td>
            <td data-label="Teacher">{subject.teacher}</td>
            <td data-label="First exam">{subject.first}</td>
            <td data-label="Second exam">{subject.second ?? "—"}</td>
            <td data-label="Assignment">{subject.work}</td>
            <td data-label="Final grade">
                <strong className={status === "Failed" ? "grade-final is-failing" : "grade-final"}>
                    {grade ?? "—"}
                </strong>
            </td>
            <td data-label="Status">
                <span className={"grade-status grade-status-" + statusClass}>{status}</span>
            </td>
        </tr>
    );
}

function Grades() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const shown = subjects.filter((subject) => {
        const text = (subject.name + " " + subject.teacher).toLowerCase();
        return (
            text.includes(search.toLowerCase().trim()) && (filter === "all" || filter === subject.name)
        );
    });

    const graded = shown.filter((subject) => finalGrade(subject) !== null);
    const grades = graded.map(finalGrade);
    const total = grades.reduce((sum, grade) => sum + grade, 0);
    const average = grades.length ? total / grades.length : 0;
    const highest = Math.max(...grades);
    const lowest = Math.min(...grades);
    const passed = grades.filter((grade) => grade >= 6).length;

    function subjectWith(grade) {
        const subject = graded.find((item) => finalGrade(item) === grade);
        return subject ? subject.name : "No graded subjects";
    }

    return (
        <DashboardLayout name="grades" title="Grades">
            <section className="page-heading">
                <div>
                    <p className="eyebrow">LEARN FROM EVERY RESULT</p>
                    <h1>My Grades</h1>
                    <p className="page-subtitle">
                        Monitor your academic performance and understand your progress.
                    </p>
                </div>
                <span className="grading-note">
                    <i className="bi bi-info-circle"></i>
                    Kosovo grading scale · 5–10
                    <span>Below 6 is failing</span>
                </span>
            </section>

            <section className="row g-3 overview-cards">
                <StatCard
                    title="Overall average"
                    value={average.toFixed(1)}
                    text="Across graded subjects"
                    icon="bi bi-award"
                    color="icon-gold"
                />
                <StatCard
                    title="Highest grade"
                    value={grades.length ? highest : "—"}
                    text={subjectWith(highest)}
                    icon="bi bi-arrow-up-circle"
                    color="icon-green"
                />
                <StatCard
                    title="Lowest grade"
                    value={grades.length ? lowest : "—"}
                    text={subjectWith(lowest)}
                    icon="bi bi-arrow-down-circle"
                    color="icon-red"
                />
                <StatCard
                    title="Passed subjects"
                    value={passed}
                    text="Final grade of 6 or higher"
                    icon="bi bi-bookmark-check"
                    color="icon-blue"
                />
            </section>

            <section className="row g-4">
                <div className="col-12">
                    <Panel
                        className="grades-table-panel"
                        eyebrow="SUBJECT RESULTS"
                        title="Gradebook"
                        action={
                            <div className="filter-inputs">
                                <SearchField
                                    placeholder="Search subjects or teachers"
                                    value={search}
                                    onChange={setSearch}
                                />
                                <select
                                    className="form-select"
                                    aria-label="Filter by subject"
                                    value={filter}
                                    onChange={(event) => setFilter(event.target.value)}
                                >
                                    <option value="all">All subjects</option>
                                    {subjects.map((subject) => (
                                        <option key={subject.name} value={subject.name}>
                                            {subject.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        }
                    >
                        <div className="table-responsive grades-table-wrap">
                            <table className="table grades-table">
                                <thead>
                                    <tr>
                                        <th>Subject</th>
                                        <th>Teacher</th>
                                        <th>First exam</th>
                                        <th>Second exam</th>
                                        <th>Assignment</th>
                                        <th>Final grade</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {shown.map((subject) => (
                                        <GradeRow key={subject.name} subject={subject} />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="grading-formula">
                            Final grade formula: first exam 30% + second exam 30% + assignment 40%, rounded to the
                            nearest whole grade.
                        </p>
                        {shown.length === 0 && (
                            <EmptyState
                                icon="bi bi-search"
                                title="No subjects found"
                                text="Try another search or choose a different subject."
                            />
                        )}
                    </Panel>
                </div>
            </section>

            <section className="row g-4 calculator-section">
                <div className="col-12">
                    <GradeCalculator />
                </div>
            </section>
        </DashboardLayout>
    );
}

export default Grades;
