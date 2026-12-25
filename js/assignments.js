function startAssignments() {
  const app = window.GradeUP;
  const key = "gradeup.assignments.v1";
  const today = app.dateKey(new Date());
  let assignments = app.readStorage(key, app.createSampleAssignments());
  let selectedId = "";

  function get(id) {
    return document.getElementById(id);
  }
  function findAssignment(id) {
    for (let i = 0; i < assignments.length; i++) {
      if (assignments[i].id === id) return assignments[i];
    }
    return null;
  }
  function render() {
    let html = "", pending = 0, completed = 0, overdue = 0;
    for (let i = 0; i < assignments.length; i++) {
      const item = assignments[i];
      let status = item.status === "completed" ? "completed" : item.due < today ? "overdue" : "pending";
      if (status === "completed") completed++;
      else if (status === "overdue") overdue++;
      else pending++;
      html += '<tr><td><div class="assignment-title-cell"><strong>' + app.escapeHTML(item.title) +
        "</strong><small>" + app.escapeHTML(item.subject) + "</small></div></td>" +
        '<td data-label="Teacher">' + app.escapeHTML(item.teacher) + "</td>" +
        '<td data-label="Assigned">' + app.formatDate(item.assigned) + "</td>" +
        '<td data-label="Due date">' + app.formatDate(item.due) + "</td>" +
        '<td data-label="Priority">' + app.escapeHTML(item.priority) + "</td>" +
        '<td data-label="Status">' + status + "</td>" +
        '<td data-label="Done"><input type="checkbox" data-done="' + item.id + '"' +
        (status === "completed" ? " checked" : "") + ' aria-label="Mark complete"></td>' +
        '<td><button type="button" data-view="' + item.id + '">View</button></td></tr>';
    }
    get("assignment-rows").innerHTML = html;
    get("assignment-empty").classList.toggle("d-none", assignments.length > 0);
    get("assignment-result-count").textContent = assignments.length + " assignments";
    get("total-count").textContent = assignments.length;
    get("pending-count").textContent = pending;
    get("completed-count").textContent = completed;
    get("overdue-count").textContent = overdue;
    const percent = assignments.length ? Math.round(completed / assignments.length * 100) : 0;
    get("completion-percent").textContent = percent;
    get("completion-progress").setAttribute("aria-valuenow", percent);
    get("completion-progress").firstElementChild.style.width = percent + "%";
  }
  function save() {
    app.writeStorage(key, assignments);
    render();
  }
  function openForm(item) {
    get("assignment-form").reset();
    get("assignment-id").value = item ? item.id : "";
    get("assignment-dialog-title").textContent = item ? "Edit assignment" : "Add assignment";
    get("assignment-assigned").value = item ? item.assigned : today;
    get("assignment-due").value = item ? item.due : "";
    get("assignment-title").value = item ? item.title : "";
    get("assignment-subject").value = item ? item.subject : "";
    get("assignment-teacher").value = item ? item.teacher : "";
    get("assignment-priority").value = item ? item.priority : "Normal";
    get("assignment-description").value = item ? item.description : "";
    get("assignment-instructions").value = item ? item.instructions : "";
    get("assignment-error").textContent = "";
    get("assignment-dialog").showModal();
  }

  get("add-assignment-button").addEventListener("click", function () {
    openForm(null);
  });
  get("assignment-rows").addEventListener("click", function (event) {
    const id = event.target.getAttribute("data-view");
    if (!id) return;
    const item = findAssignment(id);
    if (!item) return;
    selectedId = item.id;
    get("assignment-details-title").textContent = item.title;
    get("assignment-details").textContent = item.subject + " with " + item.teacher +
      ". Due " + app.formatDate(item.due) + ". " + (item.description || "No description.");
    get("complete-assignment-button").textContent = item.status === "completed" ? "Mark pending" : "Mark complete";
    get("assignment-details-dialog").showModal();
  });
  get("assignment-rows").addEventListener("change", function (event) {
    const id = event.target.getAttribute("data-done");
    if (!id) return;
    const item = findAssignment(id);
    if (item) {
      item.status = event.target.checked ? "completed" : "pending";
      save();
    }
  });
  get("assignment-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const assigned = get("assignment-assigned").value;
    const due = get("assignment-due").value;
    if (!this.reportValidity()) return;
    if (due < assigned) {
      get("assignment-error").textContent = "Due date must follow assigned date.";
      return;
    }
    const oldItem = findAssignment(get("assignment-id").value);
    const file = get("assignment-attachment").files[0];
    const item = {
      id: oldItem ? oldItem.id : "assignment-" + Date.now(),
      title: get("assignment-title").value.trim(), subject: get("assignment-subject").value,
      teacher: get("assignment-teacher").value.trim(), assigned: assigned, due: due,
      priority: get("assignment-priority").value,
      description: get("assignment-description").value.trim(),
      instructions: get("assignment-instructions").value.trim(),
      attachment: file ? file.name : oldItem ? oldItem.attachment : "",
      status: oldItem ? oldItem.status : "pending"
    };
    if (oldItem) assignments[assignments.indexOf(oldItem)] = item;
    else assignments.push(item);
    save();
    get("assignment-dialog").close();
  });
  get("edit-assignment-button").addEventListener("click", function () {
    const item = findAssignment(selectedId);
    if (item) {
      get("assignment-details-dialog").close();
      openForm(item);
    }
  });
  get("complete-assignment-button").addEventListener("click", function () {
    const item = findAssignment(selectedId);
    if (item) {
      item.status = item.status === "completed" ? "pending" : "completed";
      save();
    }
    get("assignment-details-dialog").close();
  });
  get("delete-assignment-button").addEventListener("click", function () {
    const item = findAssignment(selectedId);
    if (!item || !confirm("Delete this assignment?")) return;
    assignments.splice(assignments.indexOf(item), 1);
    save();
    get("assignment-details-dialog").close();
  });
  render();
}
startAssignments();
