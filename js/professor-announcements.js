
const announcementForm = document.getElementById("announcement-form");
const announcementList = document.getElementById("announcement-list");

let announcements = JSON.parse(
    localStorage.getItem("gradeup-announcements") || "[]"
);

function saveAnnouncements() {
    localStorage.setItem(
        "gradeup-announcements",
        JSON.stringify(announcements)
    );
}

function displayAnnouncements() {
    announcementList.innerHTML = "";

    if (announcements.length === 0) {
        announcementList.textContent = "No announcements yet.";
        return;
    }

    announcements.forEach((announcement, index) => {
        const card = document.createElement("article");
        card.className = "panel-card mb-3";

        const title = document.createElement("h3");
        title.textContent = announcement.title;

        const className = document.createElement("p");
        className.textContent = "Class: " + announcement.className;

        const message = document.createElement("p");
        message.textContent = announcement.message;

        const date = document.createElement("small");
        date.textContent = announcement.date;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-outline-danger mt-3";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            announcements.splice(index, 1);
            saveAnnouncements();
            displayAnnouncements();
        });

        card.append(title, className, message, date, deleteButton);
        announcementList.appendChild(card);
    });
}

announcementForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("announcement-title").value.trim();
    const className = document.getElementById("announcement-class").value;
    const message = document.getElementById("announcement-message").value.trim();

    if (!title || !message) {
        return;
    }

    announcements.unshift({
        title: title,
        className: className,
        message: message,
        date: new Date().toLocaleString()
    });

    saveAnnouncements();
    displayAnnouncements();

    announcementForm.reset();

    alert("Announcement published successfully!");
});

displayAnnouncements();
