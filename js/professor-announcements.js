
/* =====================================
   GRADEUP - PROFESSOR ANNOUNCEMENTS
===================================== */

const announcementForm = document.getElementById("announcement-form");
const announcementList = document.getElementById("announcement-list");

const titleInput = document.getElementById("announcement-title");
const classInput = document.getElementById("announcement-class");
const messageInput = document.getElementById("announcement-message");
const idInput = document.getElementById("announcement-id");
const searchInput = document.getElementById("announcement-search");

const totalElement = document.getElementById("announcement-total");
const classTotalElement = document.getElementById("announcement-class-total");

const STORAGE_KEY = "gradeup-announcements";

let announcements = [];

try {
    const savedData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    announcements = Array.isArray(savedData) ? savedData : [];
} catch (error) {
    announcements = [];
}


/* SAVE ANNOUNCEMENTS */

function saveAnnouncements() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(announcements)
        );
    } catch (error) {
        alert("Could not save announcements in browser storage.");
    }
}


/* UPDATE STATISTICS */

function updateStatistics() {

    totalElement.textContent = announcements.length;

    const classAnnouncements = announcements.filter(
        item => item.className !== "All Students"
    );

    classTotalElement.textContent = classAnnouncements.length;
}


/* DISPLAY ANNOUNCEMENTS */

function displayAnnouncements() {

    announcementList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredAnnouncements = announcements.filter(item => {

        return (
            item.title.toLowerCase().includes(searchValue) ||
            item.message.toLowerCase().includes(searchValue) ||
            item.className.toLowerCase().includes(searchValue)
        );

    });

    if (filteredAnnouncements.length === 0) {

        const empty = document.createElement("div");

        empty.className = "announcement-empty";

        const icon = document.createElement("i");
        icon.className = "bi bi-megaphone";

        const text = document.createElement("p");

        text.textContent = searchValue
            ? "No matching announcements found."
            : "No announcements published yet.";

        empty.append(icon, text);

        announcementList.appendChild(empty);

        updateStatistics();

        return;
    }


    filteredAnnouncements.forEach(item => {

        const article = document.createElement("article");
        article.className = "announcement-item";


        const title = document.createElement("h3");
        title.textContent = item.title;


        const message = document.createElement("p");
        message.textContent = item.message;


        const meta = document.createElement("div");
        meta.className = "announcement-meta";


        const classLabel = document.createElement("span");
        classLabel.className = "announcement-class";
        classLabel.textContent = item.className;


        const date = document.createElement("span");
        date.className = "announcement-date";
        date.textContent = item.date;


        const actions = document.createElement("div");
        actions.className = "announcement-actions";


        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "announcement-edit";
        editButton.textContent = "Edit";


        editButton.addEventListener("click", () => {
            editAnnouncement(item.id);
        });


        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "announcement-delete";
        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", () => {
            deleteAnnouncement(item.id);
        });


        actions.append(editButton, deleteButton);

        meta.append(classLabel, date, actions);

        article.append(title, message, meta);

        announcementList.appendChild(article);

    });

    updateStatistics();
}


/* PUBLISH OR UPDATE ANNOUNCEMENT */

announcementForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const className = classInput.value;
    const message = messageInput.value.trim();

    if (!title || !message) {
        alert("Please complete all required fields.");
        return;
    }


    const existingId = idInput.value;

    if (existingId) {

        const announcement = announcements.find(
            item => String(item.id) === existingId
        );

        if (announcement) {

            announcement.title = title;
            announcement.className = className;
            announcement.message = message;
            announcement.date = new Date().toLocaleString();

        }

    } else {

        announcements.unshift({

            id: Date.now().toString(),

            title: title,

            className: className,

            message: message,

            date: new Date().toLocaleString()

        });

    }


    saveAnnouncements();

    displayAnnouncements();

    announcementForm.reset();

    idInput.value = "";

    const submitButton = announcementForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.innerHTML =
        '<i class="bi bi-send"></i> Publish announcement';

});


/* EDIT ANNOUNCEMENT */

function editAnnouncement(id) {

    const announcement = announcements.find(
        item => String(item.id) === String(id)
    );

    if (!announcement) return;

    idInput.value = announcement.id;

    titleInput.value = announcement.title;

    classInput.value = announcement.className;

    messageInput.value = announcement.message;

    const submitButton = announcementForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.innerHTML =
        '<i class="bi bi-check-lg"></i> Update announcement';

    announcementForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* DELETE ANNOUNCEMENT */

function deleteAnnouncement(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this announcement?"
    );

    if (!confirmed) return;

    announcements = announcements.filter(
        item => String(item.id) !== String(id)
    );

    saveAnnouncements();

    displayAnnouncements();

}


/* SEARCH ANNOUNCEMENTS */

searchInput.addEventListener("input", displayAnnouncements);


/* CLEAR FORM */

announcementForm.addEventListener("reset", function() {

    setTimeout(() => {

        idInput.value = "";

        const submitButton = announcementForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.innerHTML =
            '<i class="bi bi-send"></i> Publish announcement';

    }, 0);

});


/* INITIAL LOAD */

displayAnnouncements();
