// Calculate final grades, update the summary, and estimate a future average.
function showGrades() {
  const subjects = [
    { name: "Mathematics", teacher: "Dr. Arben Hoxha", first: 8, second: 7, work: 9 },
    { name: "Physics", teacher: "Dr. Luan Berisha", first: 5, second: 6, work: 5 },
    { name: "Computer Science", teacher: "Prof. Elira Berisha", first: 10, second: 9, work: 10 },
    { name: "English", teacher: "Ms. Mira Gashi", first: 9, second: null, work: 9 }
  ];
  const table = document.getElementById("grade-rows");
  const search = document.getElementById("grade-search");
  const filter = document.getElementById("grade-subject-filter");

  function finalGrade(subject) {
    if (subject.second === null) return null;
    return Math.round(subject.first * 0.3 + subject.second * 0.3 + subject.work * 0.4);
  }
  function render() {
    const query = search.value.toLowerCase().trim();
    const selectedSubject = filter.value;
    let html = "", total = 0, count = 0, highest = 0, lowest = 10, passed = 0;
    let highestSubject = "", lowestSubject = "";
    for (let i = 0; i < subjects.length; i++) {
      const subject = subjects[i];
      const text = (subject.name + " " + subject.teacher).toLowerCase();
      if (query && text.indexOf(query) === -1) continue;
      if (selectedSubject !== "all" && selectedSubject !== subject.name) continue;
      const grade = finalGrade(subject);
      if (grade !== null) {
        total += grade;
        count++;
        if (grade >= 6) passed++;
        if (grade > highest) {
          highest = grade;
          highestSubject = subject.name;
        }
        if (count === 1 || grade < lowest) {
          lowest = grade;
          lowestSubject = subject.name;
        }
      }
      const result = grade === null ? "In progress" : grade >= 6 ? "Passed" : "Failed";
      const gradeClass = grade !== null && grade < 6 ? " is-failing" : "";
      const statusClass = grade === null ? "progress" : grade >= 6 ? "passed" : "failed";
      html += '<tr class="grade-subject-row"><td data-label="Subject"><strong>' + subject.name +
        '</strong></td><td data-label="Teacher">' + subject.teacher +
        '</td><td data-label="First exam">' + subject.first +
        '</td><td data-label="Second exam">' + (subject.second === null ? "—" : subject.second) +
        '</td><td data-label="Assignment">' + subject.work +
        '</td><td data-label="Final grade"><strong class="grade-final' + gradeClass + '">' +
        (grade === null ? "—" : grade) + '</strong></td><td data-label="Status"><span class="grade-status grade-status-' +
        statusClass + '">' + result + "</span></td></tr>";
    }
    table.innerHTML = html;
    const average = count ? total / count : 0;
    document.getElementById("average-grade").textContent = average.toFixed(1);
    document.getElementById("highest-grade").textContent = count ? highest : "—";
    document.getElementById("lowest-grade").textContent = count ? lowest : "—";
    document.getElementById("highest-subject").textContent = count ? highestSubject : "No graded subjects";
    document.getElementById("lowest-subject").textContent = count ? lowestSubject : "No graded subjects";
    document.getElementById("passed-subjects").textContent = passed;
  }

  filter.innerHTML = '<option value="all">All subjects</option>';
  for (let i = 0; i < subjects.length; i++) {
    filter.innerHTML += '<option value="' + subjects[i].name + '">' + subjects[i].name + "</option>";
  }
  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  const form = document.getElementById("projection-form");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const current = Number(document.getElementById("current-average").value);
    const done = Number(document.getElementById("completed-weight").value);
    const expected = Number(document.getElementById("expected-grade").value);
    const upcoming = Number(document.getElementById("upcoming-weight").value);
    const result = (current * done + expected * upcoming) / (done + upcoming);
    document.getElementById("projection-result").textContent =
      "Projected average: " + result.toFixed(1) + " / 10";
  });
  render();
}
showGrades();
