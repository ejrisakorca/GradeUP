/* GradeUP Study Materials — local browser library using IndexedDB. */

(function () {
  "use strict";

  const DB_NAME = "gradeup-study-materials";
  const STORE_NAME = "materials";
  const MAX_FILE_SIZE = 20 * 1024 * 1024;

  const $ = (id) => document.getElementById(id);

  const grid = $("materials-grid");
  const empty = $("materials-empty");
  const count = $("material-count");
  const resultsLabel = $("results-label");

  const dialog = $("upload-dialog");
  const form = $("upload-form");

  const fileInput = $("material-file");
  const titleInput = $("material-title");
  const subjectInput = $("material-subject");
  const descriptionInput = $("material-description");

  const errorBox = $("upload-error");
  const selectedName = $("selected-file-name");

  const searchInput = $("material-search");
  const subjectFilter = $("subject-filter");

  let db;
  let materials = [];
  let objectUrls = [];

  /* DATABASE */

  function openDatabase() {
    return new Promise((resolve, reject) => {

      if (!window.indexedDB) {
        return reject(
          new Error("Your browser does not support local file storage.")
        );
      }

      const request = indexedDB.open(DB_NAME, 1);

      request.onupgradeneeded = () => {

        const database = request.result;

        if (!database.objectStoreNames.contains(STORE_NAME)) {

          const store = database.createObjectStore(
            STORE_NAME,
            {
              keyPath: "id",
              autoIncrement: true
            }
          );

          store.createIndex("subject", "subject", {
            unique: false
          });
        }
      };

      request.onsuccess = () => resolve(request.result);

      request.onerror = () => {
        reject(
          request.error ||
          new Error("Could not open your materials library.")
        );
      };

    });
  }

  function storeRequest(mode, action) {

    return new Promise((resolve, reject) => {

      const transaction = db.transaction(STORE_NAME, mode);

      const request = action(
        transaction.objectStore(STORE_NAME)
      );

      request.onsuccess = () => resolve(request.result);

      request.onerror = () => {
        reject(
          request.error ||
          new Error("The operation could not be completed.")
        );
      };

    });
  }

  /* FILE TYPES */

  function getFileKind(name) {

    const extension = (
      name.split(".").pop() || ""
    ).toLowerCase();

    if (extension === "pdf") {
      return {
        className: "pdf",
        icon: "bi-file-earmark-pdf",
        label: "PDF"
      };
    }

    if (["doc", "docx", "rtf"].includes(extension)) {
      return {
        className: "doc",
        icon: "bi-file-earmark-word",
        label: extension.toUpperCase()
      };
    }

    if (["ppt", "pptx"].includes(extension)) {
      return {
        className: "ppt",
        icon: "bi-file-earmark-ppt",
        label: extension.toUpperCase()
      };
    }

    if (["jpg", "jpeg", "png", "webp"].includes(extension)) {
      return {
        className: "image",
        icon: "bi-file-earmark-image",
        label: "IMAGE"
      };
    }

    return {
      className: "other",
      icon: "bi-file-earmark-text",
      label: extension ? extension.toUpperCase() : "FILE"
    };
  }

  /* FILE SIZE */

  function formatSize(bytes) {

    if (bytes < 1024) {
      return bytes + " B";
    }

    if (bytes < 1024 * 1024) {
      return (bytes / 1024).toFixed(0) + " KB";
    }

    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  /* SECURITY */

  function escapeHtml(value) {

    return String(value).replace(
      /[&<>"']/g,
      (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char])
    );
  }

  /* RENDER MATERIALS */

  function render() {

    const query = searchInput.value.trim().toLowerCase();
    const subject = subjectFilter.value;

    const filtered = materials.filter((item) => {

      const matchesSubject =
        subject === "all" || item.subject === subject;

      const haystack = [
        item.title,
        item.fileName,
        item.subject,
        item.description
      ].join(" ").toLowerCase();

      return matchesSubject && haystack.includes(query);

    });

    count.textContent = materials.length;

    resultsLabel.textContent =
      filtered.length +
      (filtered.length === 1 ? " file" : " files");

    grid.innerHTML = "";

    empty.classList.toggle(
      "is-visible",
      filtered.length === 0
    );

    if (materials.length > 0 && filtered.length === 0) {

      empty.querySelector("h3").textContent =
        "No materials found";

      empty.querySelector("p").textContent =
        "Try another search or choose a different subject filter.";

      $("empty-upload-trigger").hidden = true;

    } else {

      empty.querySelector("h3").textContent =
        "Your library is ready";

      empty.querySelector("p").textContent =
        "You haven't uploaded any study materials yet. Add your first PDF, document, presentation or image to get started.";

      $("empty-upload-trigger").hidden = false;
    }

    filtered.forEach((item) => {

      const kind = getFileKind(item.fileName);

      const card = document.createElement("article");

      card.className = "material-card";

      card.innerHTML = `

        <div class="material-card-top">

          <span class="file-type-icon ${kind.className}">
            <i class="bi ${kind.icon}"></i>
          </span>

          <details class="material-menu">

            <summary aria-label="Material options">
              <i class="bi bi-three-dots"></i>
            </summary>

            <div class="material-menu-actions">

              <button
                type="button"
                data-action="download"
                data-id="${item.id}">
                Download
              </button>

              <button
                type="button"
                class="delete-material"
                data-action="delete"
                data-id="${item.id}">
                Remove
              </button>

            </div>

          </details>

        </div>

        <span class="material-subject">
          ${escapeHtml(item.subject)}
        </span>

        <h3>
          ${escapeHtml(item.title)}
        </h3>

        <p class="material-description">
          ${escapeHtml(item.description || "No description added.")}
        </p>

        <div class="material-meta">

          <span title="${escapeHtml(item.fileName)}">
            ${escapeHtml(item.fileName)}
          </span>

          <span>
            ${formatSize(item.size)}
          </span>

        </div>

        <a
          class="material-open"
          href="#"
          data-action="open"
          data-id="${item.id}">

          <i class="bi bi-box-arrow-up-right"></i>
          Open material

        </a>

      `;

      grid.appendChild(card);

    });

  }

  /* LOAD MATERIALS */

  async function loadMaterials() {

    materials = await storeRequest(
      "readonly",
      (store) => store.getAll()
    );

    materials.sort(
      (a, b) => b.createdAt - a.createdAt
    );

    render();
  }

  /* UPLOAD DIALOG */

  function showDialog() {

    errorBox.textContent = "";

    dialog.showModal();
  }

  function closeDialog() {

    dialog.close();
  }

  /* DOWNLOAD */

  function downloadMaterial(item) {

    const url = URL.createObjectURL(item.file);

    objectUrls.push(url);

    const link = document.createElement("a");

    link.href = url;
    link.download = item.fileName;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 30000);
  }

  /* CARD ACTIONS */

  async function handleGridAction(event) {

    const control = event.target.closest("[data-action]");

    if (!control) return;

    event.preventDefault();

    const id = Number(control.dataset.id);

    const item = materials.find(
      (entry) => entry.id === id
    );

    if (!item) return;

    if (control.dataset.action === "delete") {

      if (
        !window.confirm(
          `Remove "${item.title}" from your study library?`
        )
      ) {
        return;
      }

      await storeRequest(
        "readwrite",
        (store) => store.delete(id)
      );

      await loadMaterials();

    } else if (control.dataset.action === "download") {

      downloadMaterial(item);

    } else if (control.dataset.action === "open") {

      const url = URL.createObjectURL(item.file);

      objectUrls.push(url);

      const opened = window.open(
        url,
        "_blank",
        "noopener"
      );

      if (!opened) {
        downloadMaterial(item);
      }

    }
  }

  /* FILE SELECTION */

  fileInput.addEventListener("change", () => {

    const file = fileInput.files[0];

    selectedName.textContent = file
      ? `${file.name} · ${formatSize(file.size)}`
      : "Maximum file size: 20 MB";

    if (file && !titleInput.value.trim()) {

      titleInput.value = file.name.replace(
        /\.[^.]+$/,
        ""
      );

    }

    errorBox.textContent = "";

  });

  /* SAVE MATERIAL */

  form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const file = fileInput.files[0];

    if (!file) {

      errorBox.textContent =
        "Please choose a file first.";

      return;
    }

    if (file.size > MAX_FILE_SIZE) {

      errorBox.textContent =
        "This file is larger than 20 MB. Please choose a smaller file.";

      return;
    }

    if (!titleInput.value.trim() || !subjectInput.value) {

      errorBox.textContent =
        "Please add a title and choose a subject.";

      return;
    }

    const saveButton = $("save-material");

    saveButton.disabled = true;
    saveButton.textContent = "Saving...";

    try {

      await storeRequest(
        "readwrite",
        (store) => store.add({

          title: titleInput.value.trim(),

          subject: subjectInput.value,

          description: descriptionInput.value.trim(),

          fileName: file.name,

          type: file.type || "application/octet-stream",

          size: file.size,

          file: file,

          createdAt: Date.now()

        })
      );

      form.reset();

      selectedName.textContent =
        "Maximum file size: 20 MB";

      closeDialog();

      await loadMaterials();

    } catch (error) {

      errorBox.textContent =
        "Could not save this file. Please try again in this browser.";

    } finally {

      saveButton.disabled = false;

      saveButton.innerHTML =
        '<i class="bi bi-upload"></i> Save material';

    }

  });

  /* EVENT LISTENERS */

  $("upload-trigger").addEventListener(
    "click",
    showDialog
  );

  $("empty-upload-trigger").addEventListener(
    "click",
    showDialog
  );

  $("close-upload").addEventListener(
    "click",
    closeDialog
  );

  $("cancel-upload").addEventListener(
    "click",
    closeDialog
  );

  grid.addEventListener(
    "click",
    handleGridAction
  );

  searchInput.addEventListener(
    "input",
    render
  );

  subjectFilter.addEventListener(
    "change",
    render
  );

  dialog.addEventListener("click", (event) => {

    if (event.target === dialog) {
      closeDialog();
    }

  });

  window.addEventListener("beforeunload", () => {

    objectUrls.forEach((url) => {
      URL.revokeObjectURL(url);
    });

  });

  /* INITIALIZE */

  openDatabase()

    .then((database) => {

      db = database;

      return loadMaterials();

    })

    .catch((error) => {

      empty.classList.add("is-visible");

      empty.querySelector("h3").textContent =
        "Your library could not be opened";

      empty.querySelector("p").textContent =
        error.message;

      $("empty-upload-trigger").hidden = true;

    });

})();