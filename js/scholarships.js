document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // GRADEUP - SCHOLARSHIPS & OPPORTUNITIES
    // ==========================================

    const opportunities = [
        {
            id: 1,
            title: "Academic Excellence Scholarship",
            organization: "University of Prishtina",
            category: "scholarship",
            location: "Kosovo",
            type: "Merit-based",
            deadline: "2027-02-15",
            description: "A scholarship opportunity for students who demonstrate strong academic performance and dedication to their studies.",
            eligibility: "Undergraduate students with strong academic results.",
            link: "https://uni-pr.edu/",
            featured: true
        },
        {
            id: 2,
            title: "Erasmus+ Student Exchange",
            organization: "Erasmus+",
            category: "exchange",
            location: "Europe",
            type: "International",
            deadline: "2027-03-10",
            description: "An opportunity to study abroad, experience a new culture and develop academic and personal skills.",
            eligibility: "University students who meet their institution's exchange requirements.",
            link: "https://erasmus-plus.ec.europa.eu/",
            featured: false
        },
        {
            id: 3,
            title: "Web Development Internship",
            organization: "Innovation Center Kosovo",
            category: "internship",
            location: "Kosovo",
            type: "Internship",
            deadline: "2027-01-30",
            description: "Gain practical experience in web development and work on real-world technology projects.",
            eligibility: "Students interested in HTML, CSS, JavaScript and web development.",
            link: "https://ickosovo.com/",
            featured: false
        },
        {
            id: 4,
            title: "Student Innovation Challenge",
            organization: "Innovation Community",
            category: "competition",
            location: "International",
            type: "Competition",
            deadline: "2027-04-05",
            description: "Present your creative ideas and collaborate with other students to develop innovative solutions.",
            eligibility: "University students interested in innovation and technology.",
            link: "https://www.un.org/",
            featured: false
        },
        {
            id: 5,
            title: "Digital Skills Workshop",
            organization: "Technology Hub",
            category: "workshop",
            location: "Kosovo",
            type: "Workshop",
            deadline: "2027-02-20",
            description: "Improve your digital skills through practical sessions and interactive learning.",
            eligibility: "Students interested in developing their digital skills.",
            link: "https://www.google.com/",
            featured: false
        },
        {
            id: 6,
            title: "International Student Scholarship",
            organization: "Global Education Program",
            category: "scholarship",
            location: "Europe",
            type: "Merit-based",
            deadline: "2027-05-15",
            description: "Explore an international scholarship opportunity designed to support students in higher education.",
            eligibility: "Students who meet the program's academic and application requirements.",
            link: "https://education.ec.europa.eu/",
            featured: false
        },
        {
            id: 7,
            title: "Remote UI/UX Internship",
            organization: "Creative Digital Studio",
            category: "internship",
            location: "Remote",
            type: "Remote internship",
            deadline: "2027-03-25",
            description: "Learn about user experience, interface design and digital product development.",
            eligibility: "Students interested in design and digital products.",
            link: "https://www.behance.net/",
            featured: false
        },
        {
            id: 8,
            title: "Community Volunteering Program",
            organization: "Youth Initiative",
            category: "volunteering",
            location: "Kosovo",
            type: "Volunteering",
            deadline: "2027-06-01",
            description: "Take part in community activities, meet new people and develop teamwork skills.",
            eligibility: "Students interested in community engagement.",
            link: "https://www.unv.org/",
            featured: false
        }
    ];

    // ==========================================
    // ELEMENTS
    // ==========================================

    const opportunitiesGrid = document.getElementById("opportunitiesGrid");
    const featuredOpportunity = document.getElementById("featuredOpportunity");
    const opportunitySearch = document.getElementById("opportunitySearch");
    const locationFilter = document.getElementById("locationFilter");
    const sortFilter = document.getElementById("sortFilter");
    const categoryButtons = document.querySelectorAll("[data-category]");

    const emptyState = document.getElementById("emptyState");
    const clearFilters = document.getElementById("clearFilters");

    const savedOpportunities = document.getElementById("savedOpportunities");
    const savedSectionCount = document.getElementById("savedSectionCount");

    const applicationTableBody = document.getElementById("applicationTableBody");
    const applicationSectionCount = document.getElementById("applicationSectionCount");

    const dialog = document.getElementById("opportunityDialog");
    const dialogTitle = document.getElementById("dialogTitle");
    const dialogContent = document.getElementById("dialogContent");
    const closeDialog = document.getElementById("closeDialog");
    const dialogSave = document.getElementById("dialogSave");
    const dialogApply = document.getElementById("dialogApply");

    const toast = document.getElementById("scholarshipToast");
    const toastMessage = document.getElementById("toastMessage");

    // ==========================================
    // STORAGE
    // ==========================================

    function getStorage(key, fallback = []) {
        try {
            const data = JSON.parse(localStorage.getItem(key));
            return Array.isArray(data) ? data : fallback;
        } catch {
            return fallback;
        }
    }

    let savedIds = getStorage("gradeupSavedOpportunities");
    let applications = getStorage("gradeupApplications");

    let activeCategory = "all";
    let selectedOpportunity = null;

    function saveData() {
        localStorage.setItem(
            "gradeupSavedOpportunities",
            JSON.stringify(savedIds)
        );

        localStorage.setItem(
            "gradeupApplications",
            JSON.stringify(applications)
        );
    }

    // ==========================================
    // HELPERS
    // ==========================================

    function formatDate(date) {
        return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }

    function getDaysLeft(deadline) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const target = new Date(deadline + "T00:00:00");

        return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    }

    function showToast(message) {
        if (!toast || !toastMessage) return;

        toastMessage.textContent = message;
        toast.classList.add("show");

        clearTimeout(showToast.timeout);

        showToast.timeout = setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }

    function getOpportunity(id) {
        return opportunities.find(item => item.id === Number(id));
    }

    function isSaved(id) {
        return savedIds.includes(Number(id));
    }

    // ==========================================
    // OPPORTUNITY CARD
    // ==========================================

    function createOpportunityCard(item) {
        const saved = isSaved(item.id);
        const daysLeft = getDaysLeft(item.deadline);

        return `
            <article class="opportunity-card">

                <div class="opportunity-card-top">
                    <span class="opportunity-category ${item.category}">
                        ${item.category}
                    </span>

                    <button
                        class="save-opportunity ${saved ? "saved" : ""}"
                        data-save="${item.id}"
                        aria-label="Save opportunity"
                        title="${saved ? "Remove saved opportunity" : "Save opportunity"}"
                    >
                        <i class="bi ${saved ? "bi-bookmark-fill" : "bi-bookmark"}"></i>
                    </button>
                </div>

                <h3>${item.title}</h3>

                <p class="opportunity-organization">
                    <i class="bi bi-building"></i>
                    ${item.organization}
                </p>

                <div class="opportunity-details">
                    <span>
                        <i class="bi bi-geo-alt"></i>
                        ${item.location}
                    </span>

                    <span>
                        <i class="bi bi-calendar-event"></i>
                        ${formatDate(item.deadline)}
                    </span>
                </div>

                <div class="opportunity-card-bottom">
                    <span class="deadline-label ${daysLeft <= 7 ? "urgent" : ""}">
                        ${daysLeft < 0 ? "Deadline passed" :
                          daysLeft === 0 ? "Last day" :
                          `${daysLeft} days left`}
                    </span>

                    <button class="view-opportunity" data-view="${item.id}">
                        View details
                        <i class="bi bi-arrow-up-right"></i>
                    </button>
                </div>

            </article>
        `;
    }

    // ==========================================
    // FEATURED OPPORTUNITY
    // ==========================================

    function renderFeatured() {
        if (!featuredOpportunity) return;

        const featured = opportunities.find(item => item.featured);

        if (!featured) {
            featuredOpportunity.innerHTML = "";
            return;
        }

        featuredOpportunity.innerHTML = `
            <article class="featured-card">

                <div class="featured-card-content">

                    <span class="featured-tag">
                        <i class="bi bi-star-fill"></i>
                        Featured opportunity
                    </span>

                    <h3>${featured.title}</h3>

                    <p>${featured.description}</p>

                    <div class="featured-meta">
                        <span>
                            <i class="bi bi-building"></i>
                            ${featured.organization}
                        </span>

                        <span>
                            <i class="bi bi-calendar"></i>
                            Deadline: ${formatDate(featured.deadline)}
                        </span>
                    </div>

                    <button class="featured-view" data-view="${featured.id}">
                        Explore opportunity
                        <i class="bi bi-arrow-right"></i>
                    </button>

                </div>

                <div class="featured-card-icon">
                    <i class="bi bi-mortarboard"></i>
                </div>

            </article>
        `;
    }

    // ==========================================
    // FILTERING
    // ==========================================

    function getFilteredOpportunities() {
        let filtered = [...opportunities];

        const searchValue = opportunitySearch
            ? opportunitySearch.value.toLowerCase().trim()
            : "";

        const locationValue = locationFilter
            ? locationFilter.value
            : "all";

        const sortValue = sortFilter
            ? sortFilter.value
            : "default";

        if (activeCategory !== "all") {
            filtered = filtered.filter(item =>
                item.category === activeCategory
            );
        }

        if (searchValue) {
            filtered = filtered.filter(item =>
                item.title.toLowerCase().includes(searchValue) ||
                item.organization.toLowerCase().includes(searchValue) ||
                item.description.toLowerCase().includes(searchValue)
            );
        }

        if (locationValue !== "all") {
            filtered = filtered.filter(item => {
                if (locationValue === "local") {
                    return item.location === "Kosovo";
                }

                if (locationValue === "international") {
                    return item.location === "Europe" ||
                           item.location === "International";
                }

                if (locationValue === "remote") {
                    return item.location === "Remote";
                }

                return true;
            });
        }

        if (sortValue === "deadline") {
            filtered.sort((a, b) =>
                new Date(a.deadline) - new Date(b.deadline)
            );
        }

        if (sortValue === "alphabetical") {
            filtered.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        if (sortValue === "category") {
            filtered.sort((a, b) =>
                a.category.localeCompare(b.category)
            );
        }

        return filtered;
    }

    function renderOpportunities() {
        if (!opportunitiesGrid) return;

        const filtered = getFilteredOpportunities();

        opportunitiesGrid.innerHTML = filtered
            .map(createOpportunityCard)
            .join("");

        if (emptyState) {
            emptyState.style.display = filtered.length ? "none" : "block";
        }

        const resultsCount = document.getElementById("resultsCount");

        if (resultsCount) {
            resultsCount.textContent = `${filtered.length} opportunities found`;
        }
    }

    // ==========================================
    // SAVED OPPORTUNITIES
    // ==========================================

    function toggleSave(id) {
        id = Number(id);

        if (isSaved(id)) {
            savedIds = savedIds.filter(savedId => savedId !== id);
            showToast("Opportunity removed from saved items.");
        } else {
            savedIds.push(id);
            showToast("Opportunity saved successfully!");
        }

        saveData();
        renderOpportunities();
        renderSavedOpportunities();
        updateDialogSaveButton();
    }

    function renderSavedOpportunities() {
        if (!savedOpportunities) return;

        const savedItems = opportunities.filter(item =>
            isSaved(item.id)
        );

        if (savedSectionCount) {
            savedSectionCount.textContent = savedItems.length;
        }

        if (savedItems.length === 0) {
            savedOpportunities.innerHTML = `
                <div class="saved-empty">
                    <i class="bi bi-bookmark"></i>
                    <h3>No saved opportunities yet</h3>
                    <p>Save opportunities you're interested in and find them here.</p>
                </div>
            `;
            return;
        }

        savedOpportunities.innerHTML = savedItems
            .map(createOpportunityCard)
            .join("");
    }

    // ==========================================
    // APPLICATION TRACKER
    // ==========================================

    function renderApplications() {
        if (!applicationTableBody) return;

        if (applicationSectionCount) {
            applicationSectionCount.textContent = applications.length;
        }

        if (applications.length === 0) {
            applicationTableBody.innerHTML = `
                <tr>
                    <td colspan="4" class="empty-table">
                        You haven't applied to any opportunities yet.
                    </td>
                </tr>
            `;
            return;
        }

        applicationTableBody.innerHTML = applications.map(app => {
            const item = getOpportunity(app.id);

            if (!item) return "";

            return `
                <tr>
                    <td>
                        <strong>${item.title}</strong>
                    </td>

                    <td>${item.organization}</td>

                    <td>${formatDate(app.date)}</td>

                    <td>
                        <select
                            class="application-status-select"
                            data-status="${item.id}"
                        >
                            <option value="Planning" ${app.status === "Planning" ? "selected" : ""}>Planning</option>
                            <option value="Applied" ${app.status === "Applied" ? "selected" : ""}>Applied</option>
                            <option value="Under Review" ${app.status === "Under Review" ? "selected" : ""}>Under Review</option>
                            <option value="Accepted" ${app.status === "Accepted" ? "selected" : ""}>Accepted</option>
                            <option value="Rejected" ${app.status === "Rejected" ? "selected" : ""}>Rejected</option>
                        </select>
                    </td>
                </tr>
            `;
        }).join("");
    }

    function addApplication(id) {
        id = Number(id);

        const existing = applications.find(app => app.id === id);

        if (existing) {
            showToast("This opportunity is already in your tracker.");
            return;
        }

        applications.push({
            id: id,
            date: new Date().toISOString().split("T")[0],
            status: "Planning"
        });

        saveData();
        renderApplications();

        showToast("Added to your application tracker!");
    }

    // ==========================================
    // OPPORTUNITY MODAL
    // ==========================================

    function openDialog(id) {
        const item = getOpportunity(id);

        if (!item || !dialog) return;

        selectedOpportunity = item;

        if (dialogTitle) {
            dialogTitle.textContent = item.title;
        }

        if (dialogContent) {
            dialogContent.innerHTML = `
                <div class="dialog-opportunity-info">

                    <span class="opportunity-category ${item.category}">
                        ${item.category}
                    </span>

                    <p class="dialog-organization">
                        <i class="bi bi-building"></i>
                        ${item.organization}
                    </p>

                    <div class="dialog-detail-grid">

                        <div>
                            <i class="bi bi-geo-alt"></i>
                            <span>Location</span>
                            <strong>${item.location}</strong>
                        </div>

                        <div>
                            <i class="bi bi-calendar-event"></i>
                            <span>Deadline</span>
                            <strong>${formatDate(item.deadline)}</strong>
                        </div>

                        <div>
                            <i class="bi bi-tag"></i>
                            <span>Type</span>
                            <strong>${item.type}</strong>
                        </div>

                    </div>

                    <h4>About this opportunity</h4>
                    <p>${item.description}</p>

                    <h4>Eligibility</h4>
                    <p>${item.eligibility}</p>

                    <div class="dialog-deadline">
                        <i class="bi bi-clock"></i>
                        ${getDaysLeft(item.deadline) < 0
                            ? "The listed deadline has passed."
                            : `${getDaysLeft(item.deadline)} days remaining`}
                    </div>

                </div>
            `;
        }

        updateDialogSaveButton();

        dialog.classList.add("active");
        dialog.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeOpportunityDialog() {
        if (!dialog) return;

        dialog.classList.remove("active");
        dialog.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        selectedOpportunity = null;
    }

    function updateDialogSaveButton() {
        if (!dialogSave || !selectedOpportunity) return;

        const saved = isSaved(selectedOpportunity.id);

        dialogSave.innerHTML = saved
            ? '<i class="bi bi-bookmark-fill"></i> Saved'
            : '<i class="bi bi-bookmark"></i> Save';

        dialogSave.classList.toggle("saved", saved);
    }

    // ==========================================
    // CATEGORY BUTTONS
    // ==========================================

    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            activeCategory = button.dataset.category;

            renderOpportunities();
        });
    });

    // ==========================================
    // SEARCH AND FILTER EVENTS
    // ==========================================

    if (opportunitySearch) {
        opportunitySearch.addEventListener("input", renderOpportunities);
    }

    if (locationFilter) {
        locationFilter.addEventListener("change", renderOpportunities);
    }

    if (sortFilter) {
        sortFilter.addEventListener("change", renderOpportunities);
    }

    if (clearFilters) {
        clearFilters.addEventListener("click", () => {
            if (opportunitySearch) opportunitySearch.value = "";
            if (locationFilter) locationFilter.value = "all";
            if (sortFilter) sortFilter.value = "default";

            activeCategory = "all";

            categoryButtons.forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.category === "all"
                );
            });

            renderOpportunities();
        });
    }

    // ==========================================
    // EVENT DELEGATION
    // ==========================================

    document.addEventListener("click", event => {
        const saveButton = event.target.closest("[data-save]");
        const viewButton = event.target.closest("[data-view]");

        if (saveButton) {
            toggleSave(saveButton.dataset.save);
        }

        if (viewButton) {
            openDialog(viewButton.dataset.view);
        }
    });

    // ==========================================
    // MODAL BUTTONS
    // ==========================================

    if (closeDialog) {
        closeDialog.addEventListener("click", closeOpportunityDialog);
    }

    if (dialog) {
        dialog.addEventListener("click", event => {
            if (event.target === dialog) {
                closeOpportunityDialog();
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeOpportunityDialog();
        }
    });

    if (dialogSave) {
        dialogSave.addEventListener("click", () => {
            if (selectedOpportunity) {
                toggleSave(selectedOpportunity.id);
            }
        });
    }

    if (dialogApply) {
        dialogApply.addEventListener("click", () => {
            if (!selectedOpportunity) return;

            const item = selectedOpportunity;

            addApplication(item.id);
            closeOpportunityDialog();

            // Hap faqen e aplikimit në tab të ri.
            if (item.link) {
                window.open(item.link, "_blank", "noopener,noreferrer");
            }
        });
    }

    // ==========================================
    // APPLICATION STATUS CHANGE
    // ==========================================

    if (applicationTableBody) {
        applicationTableBody.addEventListener("change", event => {
            const select = event.target.closest("[data-status]");

            if (!select) return;

            const id = Number(select.dataset.status);

            const application = applications.find(app =>
                app.id === id
            );

            if (application) {
                application.status = select.value;
                saveData();
                showToast("Application status updated!");
            }
        });
    }

    // ==========================================
    // INITIAL RENDER
    // ==========================================

    renderFeatured();
    renderOpportunities();
    renderSavedOpportunities();
    renderApplications();

});
