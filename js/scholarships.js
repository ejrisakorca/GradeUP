
/* =========================================
   GRADEUP - SCHOLARSHIPS & OPPORTUNITIES
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTS
    // =====================================

    const opportunitiesGrid = document.getElementById("opportunitiesGrid");
    const featuredOpportunity = document.getElementById("featuredOpportunity");
    const opportunitySearch = document.getElementById("opportunitySearch");
    const locationFilter = document.getElementById("locationFilter");
    const sortFilter = document.getElementById("sortFilter");
    const categoryButtons = document.querySelectorAll("[data-category]");

    const savedOpportunities = document.getElementById("savedOpportunities");
    const applicationTableBody = document.getElementById("applicationTableBody");

    const totalOpportunities = document.getElementById("totalOpportunities");
    const savedCount = document.getElementById("savedCount");
    const applicationCount = document.getElementById("applicationCount");

    const emptyState = document.getElementById("emptyState");

    const opportunityDialog = document.getElementById("opportunityDialog");
    const dialogTitle = document.getElementById("dialogTitle");
    const dialogContent = document.getElementById("dialogContent");
    const closeDialog = document.getElementById("closeDialog");
    const dialogSave = document.getElementById("dialogSave");
    const dialogApply = document.getElementById("dialogApply");

    const scholarshipToast = document.getElementById("scholarshipToast");
    const toastMessage = document.getElementById("toastMessage");


    // =====================================
    // SAMPLE OPPORTUNITIES
    // Demo data - replace with real listings
    // =====================================

    const opportunities = [

        {
            id: 1,
            title: "Merit-Based Student Scholarship",
            category: "scholarship",
            organization: "GradeUP Demo University",
            location: "Kosovo",
            type: "Scholarship",
            deadline: "2027-03-15",
            description: "A sample scholarship opportunity for students who demonstrate academic dedication and interest in personal development.",
            eligibility: "University students with good academic standing.",
            benefits: "Example tuition support and academic mentoring.",
            featured: true
        },

        {
            id: 2,
            title: "Frontend Web Development Intern",
            category: "internship",
            organization: "Digital Future Academy",
            location: "Remote",
            type: "Internship",
            deadline: "2027-02-20",
            description: "A sample internship where students can develop their frontend development knowledge through practical projects.",
            eligibility: "Students interested in HTML, CSS and JavaScript.",
            benefits: "Practical experience and mentorship.",
            featured: false
        },

        {
            id: 3,
            title: "Erasmus+ Student Exchange",
            category: "exchange",
            organization: "International Student Program",
            location: "Europe",
            type: "Exchange",
            deadline: "2027-04-10",
            description: "A sample international exchange opportunity that introduces students to studying in a different academic environment.",
            eligibility: "University students who meet the host institution's requirements.",
            benefits: "International academic experience and cultural exchange.",
            featured: false
        },

        {
            id: 4,
            title: "Student Innovation Challenge",
            category: "competition",
            organization: "Future Innovators",
            location: "Kosovo",
            type: "Competition",
            deadline: "2027-03-05",
            description: "A sample competition inviting students to present creative ideas and innovative technology solutions.",
            eligibility: "University students working individually or in teams.",
            benefits: "Recognition, feedback and networking.",
            featured: false
        },

        {
            id: 5,
            title: "Community Volunteering Program",
            category: "volunteering",
            organization: "Youth Community Network",
            location: "Kosovo",
            type: "Volunteering",
            deadline: "2027-05-01",
            description: "A sample volunteering opportunity for students who want to participate in community projects.",
            eligibility: "Students interested in community engagement.",
            benefits: "Volunteer experience and teamwork skills.",
            featured: false
        },

        {
            id: 6,
            title: "UI/UX Design Workshop",
            category: "workshop",
            organization: "Creative Digital Lab",
            location: "Remote",
            type: "Workshop",
            deadline: "2027-02-28",
            description: "A sample workshop introducing students to user interface and user experience design.",
            eligibility: "Students interested in digital design.",
            benefits: "Learning materials and a sample completion certificate.",
            featured: false
        },

        {
            id: 7,
            title: "Women in Technology Scholarship",
            category: "scholarship",
            organization: "Technology Education Foundation",
            location: "Europe",
            type: "Scholarship",
            deadline: "2027-04-20",
            description: "A sample educational support opportunity encouraging participation in technology and computer science.",
            eligibility: "Applicants must meet the program's published criteria.",
            benefits: "Example educational funding and mentorship.",
            featured: false
        },

        {
            id: 8,
            title: "Junior Software Developer Internship",
            category: "internship",
            organization: "CodeLab Academy",
            location: "Remote",
            type: "Internship",
            deadline: "2027-03-25",
            description: "A sample internship focused on programming fundamentals, teamwork and software development.",
            eligibility: "Students with basic programming knowledge.",
            benefits: "Practical coding experience and feedback.",
            featured: false
        }

    ];


    // =====================================
    // LOCAL STORAGE
    // =====================================

    let savedIds = JSON.parse(localStorage.getItem("gradeupSavedOpportunities")) || [];

    let applications = JSON.parse(localStorage.getItem("gradeupApplications")) || [];

    let activeCategory = "all";
    let currentOpportunity = null;


    // =====================================
    // HELPER FUNCTIONS
    // =====================================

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


    function showToast(message) {
        if (!scholarshipToast || !toastMessage) return;

        toastMessage.textContent = message;
        scholarshipToast.classList.add("show");

        clearTimeout(showToast.timer);

        showToast.timer = setTimeout(() => {
            scholarshipToast.classList.remove("show");
        }, 2800);
    }


    function formatDate(date) {
        return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }


    function getCategoryIcon(category) {
        const icons = {
            scholarship: "bi-mortarboard-fill",
            internship: "bi-briefcase-fill",
            exchange: "bi-globe",
            competition: "bi-trophy-fill",
            volunteering: "bi-heart-fill",
            workshop: "bi-lightbulb-fill"
        };

        return icons[category] || "bi-stars";
    }


    function isSaved(id) {
        return savedIds.includes(id);
    }


    // =====================================
    // FILTER OPPORTUNITIES
    // =====================================

    function getFilteredOpportunities() {

        let filtered = [...opportunities];

        // Category filter
        if (activeCategory !== "all") {
            filtered = filtered.filter(item =>
                item.category === activeCategory
            );
        }

        // Search filter
        const searchText = opportunitySearch
            ? opportunitySearch.value.toLowerCase().trim()
            : "";

        if (searchText) {
            filtered = filtered.filter(item =>
                item.title.toLowerCase().includes(searchText) ||
                item.organization.toLowerCase().includes(searchText) ||
                item.description.toLowerCase().includes(searchText)
            );
        }

        // Location filter
        const selectedLocation = locationFilter
            ? locationFilter.value
            : "all";

        if (selectedLocation && selectedLocation !== "all") {
            filtered = filtered.filter(item =>
                item.location.toLowerCase() === selectedLocation.toLowerCase()
            );
        }

        // Sorting
        const sorting = sortFilter ? sortFilter.value : "deadline";

        if (sorting === "deadline") {
            filtered.sort((a, b) =>
                new Date(a.deadline) - new Date(b.deadline)
            );
        }

        if (sorting === "alphabetical") {
            filtered.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        if (sorting === "category") {
            filtered.sort((a, b) =>
                a.category.localeCompare(b.category)
            );
        }

        return filtered;
    }



    function createOpportunityCard(item) {

        const saved = isSaved(item.id);

        return `
            <article class="opportunity-card">

                <div class="opportunity-card-top">

                    <div class="opportunity-type-icon">
                        <i class="bi ${getCategoryIcon(item.category)}"></i>
                    </div>

                    <span class="opportunity-type">
                        ${item.type}
                    </span>

                    <button
                        class="save-opportunity ${saved ? "saved" : ""}"
                        data-save="${item.id}"
                        aria-label="Save opportunity"
                        aria-pressed="${saved}"
                        title="${saved ? "Remove from saved" : "Save opportunity"}"
                    >
                        <i class="bi ${saved ? "bi-bookmark-fill" : "bi-bookmark"}"></i>
                    </button>

                </div>

                <h3>${item.title}</h3>

                <p class="opportunity-card-description">
                    ${item.description}
                </p>

                <div class="opportunity-card-details">

                    <span>
                        <i class="bi bi-building"></i>
                        ${item.organization}
                    </span>

                    <span>
                        <i class="bi bi-geo-alt"></i>
                        ${item.location}
                    </span>

                    <span>
                        <i class="bi bi-calendar-event"></i>
                        Deadline: ${formatDate(item.deadline)}
                    </span>

                </div>

                <div class="opportunity-card-footer">

                    <div class="deadline-label">
                        Application deadline
                        <strong>${formatDate(item.deadline)}</strong>
                    </div>

                    <button
                        class="opportunity-btn"
                        data-details="${item.id}"
                    >
                        View details
                        <i class="bi bi-arrow-right"></i>
                    </button>

                </div>

            </article>
        `;
    }


   
    function renderOpportunities() {

        if (!opportunitiesGrid) return;

        const filtered = getFilteredOpportunities();

        opportunitiesGrid.innerHTML = filtered
            .map(createOpportunityCard)
            .join("");

        if (emptyState) {
            emptyState.style.display = filtered.length === 0
                ? "block"
                : "none";
        }

        renderStatistics();
    }




    function renderFeaturedOpportunity() {

        if (!featuredOpportunity) return;

        const featured = opportunities.find(item => item.featured);

        if (!featured) {
            featuredOpportunity.innerHTML = "";
            return;
        }

        featuredOpportunity.innerHTML = `
            <article class="featured-card">

                <div class="featured-card-content">

                    <span class="featured-label">
                        <i class="bi bi-stars"></i>
                        Featured opportunity
                    </span>

                    <h3>${featured.title}</h3>

                    <p>${featured.description}</p>

                    <div class="featured-details">

                        <span>
                            <i class="bi bi-building"></i>
                            ${featured.organization}
                        </span>

                        <span>
                            <i class="bi bi-geo-alt"></i>
                            ${featured.location}
                        </span>

                        <span>
                            <i class="bi bi-calendar"></i>
                            ${formatDate(featured.deadline)}
                        </span>

                    </div>

                    <br>

                    <button
                        class="opportunity-btn"
                        data-details="${featured.id}"
                    >
                        Explore opportunity
                        <i class="bi bi-arrow-right"></i>
                    </button>

                </div>

            </article>
        `;
    }




    function toggleSave(id) {

        if (isSaved(id)) {
            savedIds = savedIds.filter(savedId => savedId !== id);
            showToast("Removed from saved opportunities.");
        } else {
            savedIds.push(id);
            showToast("Opportunity saved successfully!");
        }

        saveData();

        renderOpportunities();
        renderSavedOpportunities();

        if (currentOpportunity && currentOpportunity.id === id) {
            updateDialogSaveButton();
        }
    }




    function renderSavedOpportunities() {

        if (!savedOpportunities) return;

        const savedItems = opportunities.filter(item =>
            isSaved(item.id)
        );

        if (savedItems.length === 0) {
            savedOpportunities.innerHTML = `
                <div class="opportunities-empty">
                    <i class="bi bi-bookmark"></i>
                    <h3>No saved opportunities yet</h3>
                    <p>Save opportunities that interest you and find them here.</p>
                </div>
            `;
            return;
        }

        savedOpportunities.innerHTML = savedItems.map(item => `
            <div class="saved-opportunity-item">

                <div class="opportunity-type-icon">
                    <i class="bi ${getCategoryIcon(item.category)}"></i>
                </div>

                <div style="flex: 1;">
                    <h4>${item.title}</h4>
                    <p>${item.organization} · ${item.type}</p>
                </div>

                <button
                    class="save-opportunity saved"
                    data-save="${item.id}"
                    aria-label="Remove saved opportunity"
                >
                    <i class="bi bi-bookmark-fill"></i>
                </button>

            </div>
        `).join("");
    }



    function openOpportunityDetails(id) {

        const item = opportunities.find(opportunity =>
            opportunity.id === id
        );

        if (!item || !opportunityDialog) return;

        currentOpportunity = item;

        if (dialogTitle) {
            dialogTitle.textContent = item.title;
        }

        if (dialogContent) {
            dialogContent.innerHTML = `
                <div class="opportunity-type">
                    ${item.type}
                </div>

                <p class="dialog-description">
                    ${item.description}
                </p>

                <div class="opportunity-card-details">

                    <span>
                        <i class="bi bi-building"></i>
                        Organization: ${item.organization}
                    </span>

                    <span>
                        <i class="bi bi-geo-alt"></i>
                        Location: ${item.location}
                    </span>

                    <span>
                        <i class="bi bi-calendar-event"></i>
                        Deadline: ${formatDate(item.deadline)}
                    </span>

                    <span>
                        <i class="bi bi-person-check"></i>
                        Eligibility: ${item.eligibility}
                    </span>

                    <span>
                        <i class="bi bi-gift"></i>
                        Benefits: ${item.benefits}
                    </span>

                </div>

                <p class="demo-label" style="margin-top: 18px;">
                    <i class="bi bi-info-circle"></i>
                    Sample demonstration listing
                </p>
            `;
        }

        updateDialogSaveButton();

        if (typeof opportunityDialog.showModal === "function") {
            opportunityDialog.showModal();
        }
    }





    function updateDialogSaveButton() {

        if (!dialogSave || !currentOpportunity) return;

        const saved = isSaved(currentOpportunity.id);

        dialogSave.innerHTML = saved
            ? '<i class="bi bi-bookmark-fill"></i> Saved'
            : '<i class="bi bi-bookmark"></i> Save';

        dialogSave.dataset.saved = saved;
    }



    function applyToOpportunity() {

        if (!currentOpportunity) return;

        const alreadyApplied = applications.some(application =>
            application.id === currentOpportunity.id
        );

        if (alreadyApplied) {
            showToast("This opportunity is already in your tracker.");
            return;
        }

        applications.push({
            id: currentOpportunity.id,
            title: currentOpportunity.title,
            organization: currentOpportunity.organization,
            date: new Date().toISOString().split("T")[0],
            status: "Planning"
        });

        saveData();

        renderApplications();
        renderStatistics();

        if (opportunityDialog && opportunityDialog.open) {
            opportunityDialog.close();
        }

        showToast("Added to your application tracker!");
    }




    function renderApplications() {

        if (!applicationTableBody) return;

        if (applications.length === 0) {
            applicationTableBody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align:center; padding:25px;">
                        No applications tracked yet.
                    </td>
                </tr>
            `;
            return;
        }

        applicationTableBody.innerHTML = applications.map(application => `
            <tr>

                <td>
                    <strong>${application.title}</strong>
                </td>

                <td>${application.organization}</td>

                <td>${formatDate(application.date)}</td>

                <td>
                    <select
                        class="application-status-select"
                        data-application-status="${application.id}"
                        aria-label="Update application status"
                    >
                        <option value="Planning" ${application.status === "Planning" ? "selected" : ""}>
                            Planning
                        </option>

                        <option value="Submitted" ${application.status === "Submitted" ? "selected" : ""}>
                            Submitted
                        </option>

                        <option value="Under Review" ${application.status === "Under Review" ? "selected" : ""}>
                            Under Review
                        </option>

                        <option value="Accepted" ${application.status === "Accepted" ? "selected" : ""}>
                            Accepted
                        </option>

                        <option value="Not Selected" ${application.status === "Not Selected" ? "selected" : ""}>
                            Not Selected
                        </option>
                    </select>
                </td>

            </tr>
        `).join("");
    }



    function renderStatistics() {

        if (totalOpportunities) {
            totalOpportunities.textContent = opportunities.length;
        }

        if (savedCount) {
            savedCount.textContent = savedIds.length;
        }

        if (applicationCount) {
            applicationCount.textContent = applications.length;
        }
    }


    // =====================================
    // EVENT LISTENERS
    // =====================================

    // Search
    if (opportunitySearch) {
        opportunitySearch.addEventListener("input", renderOpportunities);
    }

    // Location
    if (locationFilter) {
        locationFilter.addEventListener("change", renderOpportunities);
    }

    // Sorting
    if (sortFilter) {
        sortFilter.addEventListener("change", renderOpportunities);
    }

    // Categories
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


    // Save and details buttons
    document.addEventListener("click", event => {

        const saveButton = event.target.closest("[data-save]");

        if (saveButton) {
            const id = Number(saveButton.dataset.save);
            toggleSave(id);
            return;
        }

        const detailsButton = event.target.closest("[data-details]");

        if (detailsButton) {
            const id = Number(detailsButton.dataset.details);
            openOpportunityDetails(id);
        }

    });


    // Modal close
    if (closeDialog && opportunityDialog) {
        closeDialog.addEventListener("click", () => {
            opportunityDialog.close();
        });
    }


    // Close modal when clicking outside
    if (opportunityDialog) {
        opportunityDialog.addEventListener("click", event => {

            if (event.target === opportunityDialog) {
                opportunityDialog.close();
            }

        });
    }


    // Modal save
    if (dialogSave) {
        dialogSave.addEventListener("click", () => {

            if (!currentOpportunity) return;

            toggleSave(currentOpportunity.id);

        });
    }


    // Modal apply
    if (dialogApply) {
        dialogApply.addEventListener("click", applyToOpportunity);
    }


    // Update application status
    if (applicationTableBody) {

        applicationTableBody.addEventListener("change", event => {

            const select = event.target.closest("[data-application-status]");

            if (!select) return;

            const id = Number(select.dataset.applicationStatus);

            const application = applications.find(item =>
                item.id === id
            );

            if (application) {
                application.status = select.value;

                saveData();

                showToast("Application status updated.");
            }

        });

    }




    renderFeaturedOpportunity();
    renderOpportunities();
    renderSavedOpportunities();
    renderApplications();
    renderStatistics();

});
