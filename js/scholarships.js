
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // =========================================
  // GRADEUP - SCHOLARSHIPS & OPPORTUNITIES
  // =========================================

  const opportunities = [
    {
      id: 1,
      title: "Future Leaders Scholarship",
      category: "scholarship",
      organization: "GradeUP Demo Foundation",
      location: "Europe",
      deadline: "2027-02-15",
      description: "A demonstration scholarship opportunity for students who want to develop their academic skills and take part in educational activities.",
      details: "This sample opportunity represents an academic scholarship. Check the official provider's requirements, eligibility criteria and application process before applying.",
      featured: true
    },
    {
      id: 2,
      title: "Junior Web Developer Internship",
      category: "internship",
      organization: "Digital Skills Program",
      location: "Remote",
      deadline: "2027-01-30",
      description: "A sample internship for students interested in web development, teamwork and practical software projects.",
      details: "The demonstration internship focuses on introductory web development activities, collaboration and building practical project experience.",
      featured: false
    },
    {
      id: 3,
      title: "European Student Exchange",
      category: "exchange",
      organization: "Student Mobility Network",
      location: "Europe",
      deadline: "2027-03-10",
      description: "Explore a sample student exchange experience focused on international learning and cultural collaboration.",
      details: "This sample listing represents a student mobility opportunity. Actual destinations, eligibility and funding depend on the official program.",
      featured: false
    },
    {
      id: 4,
      title: "Young Innovators Challenge",
      category: "competition",
      organization: "Innovation Community",
      location: "Kosovo",
      deadline: "2027-02-05",
      description: "A demonstration challenge where students can present creative ideas and work on innovative solutions.",
      details: "The sample competition encourages creative thinking, presentation skills and collaboration between students.",
      featured: false
    },
    {
      id: 5,
      title: "Introduction to UI/UX Design",
      category: "workshop",
      organization: "Creative Learning Hub",
      location: "Remote",
      deadline: "2027-01-25",
      description: "A sample workshop introducing user experience, interface design and creative problem-solving.",
      details: "This demonstration workshop introduces basic design concepts, user-centered thinking and interface planning.",
      featured: false
    },
    {
      id: 6,
      title: "Academic Excellence Award",
      category: "scholarship",
      organization: "Education Support Program",
      location: "Kosovo",
      deadline: "2027-03-20",
      description: "A sample academic award designed to represent opportunities supporting students and their educational goals.",
      details: "This is a demonstration listing. Check the official provider for any real academic requirements or award conditions.",
      featured: false
    },
    {
      id: 7,
      title: "Digital Marketing Internship",
      category: "internship",
      organization: "NextGen Learning",
      location: "Remote",
      deadline: "2027-02-22",
      description: "A sample opportunity for students interested in communication, digital content and marketing.",
      details: "The demonstration internship represents an introductory learning experience in digital communication and marketing.",
      featured: false
    },
    {
      id: 8,
      title: "Community Volunteering Program",
      category: "volunteering",
      organization: "Youth Action Network",
      location: "Kosovo",
      deadline: "2027-04-01",
      description: "A sample volunteering opportunity focused on community engagement, teamwork and social responsibility.",
      details: "This demonstration program represents ways students can participate in community activities and develop practical skills.",
      featured: false
    }
  ];

  const STORAGE_SAVED = "gradeupSavedOpportunities";
  const STORAGE_APPLICATIONS = "gradeupApplications";

  const getElement = (selector) => document.querySelector(selector);

  const grid = getElement("#opportunitiesGrid");
  const featuredContainer = getElement("#featuredOpportunity");
  const searchInput = getElement("#opportunitySearch");
  const locationFilter = getElement("#locationFilter");
  const sortFilter = getElement("#sortFilter");
  const emptyState = getElement("#emptyState");

  const savedContainer = getElement("#savedOpportunities");
  const applicationBody = getElement("#applicationTableBody");

  const dialog = getElement("#opportunityDialog");
  const dialogTitle = getElement("#dialogTitle");
  const dialogContent = getElement("#dialogContent");

  let activeCategory = "all";
  let activeOpportunityId = null;

  // =========================================
  // LOCAL STORAGE
  // =========================================

  function readStorage(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast("Your browser could not save this change.");
    }
  }

  let savedIds = readStorage(STORAGE_SAVED);
  let applications = readStorage(STORAGE_APPLICATIONS);

  savedIds = savedIds.filter(id =>
    opportunities.some(opportunity => opportunity.id === Number(id))
  );

  applications = applications.filter(application =>
    opportunities.some(opportunity => opportunity.id === Number(application.id))
  );

  function saveData() {
    writeStorage(STORAGE_SAVED, savedIds);
    writeStorage(STORAGE_APPLICATIONS, applications);
  }

  // =========================================
  // HELPERS
  // =========================================

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function getOpportunity(id) {
    return opportunities.find(item => item.id === Number(id));
  }

  function formatDate(dateString) {
    const date = new Date(`${dateString}T12:00:00`);

    return new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(date);
  }

  function getCategoryName(category) {
    const names = {
      scholarship: "Scholarship",
      internship: "Internship",
      exchange: "Exchange",
      competition: "Competition",
      workshop: "Workshop",
      volunteering: "Volunteering"
    };

    return names[category] || category;
  }

  function getCategoryIcon(category) {
    const icons = {
      scholarship: "bi-award",
      internship: "bi-briefcase",
      exchange: "bi-globe",
      competition: "bi-trophy",
      workshop: "bi-lightbulb",
      volunteering: "bi-heart"
    };

    return icons[category] || "bi-stars";
  }

  function showToast(message) {
    const region = getElement("#toast-region");

    if (!region) return;

    const toast = document.createElement("div");
    toast.className = "app-toast";

    toast.innerHTML = `
      <i class="bi bi-check-circle-fill"></i>
      <span>${escapeHTML(message)}</span>
    `;

    region.appendChild(toast);

    window.setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  // =========================================
  // COUNTERS
  // =========================================

  function updateCounters() {
    getElement("#totalOpportunities").textContent = opportunities.length;
    getElement("#savedCount").textContent = savedIds.length;
    getElement("#applicationCount").textContent = applications.length;

    getElement("#savedSectionCount").textContent =
      `${savedIds.length} saved`;

    getElement("#applicationSectionCount").textContent =
      `${applications.length} ${applications.length === 1 ? "application" : "applications"}`;
  }

  // =========================================
  // FILTERING AND SORTING
  // =========================================

  function getFilteredOpportunities() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedLocation = locationFilter.value;
    const selectedSort = sortFilter.value;

    let filtered = opportunities.filter(opportunity => {
      const matchesCategory =
        activeCategory === "all" ||
        opportunity.category === activeCategory;

      const matchesLocation =
        selectedLocation === "all" ||
        opportunity.location === selectedLocation;

      const searchableText = [
        opportunity.title,
        opportunity.organization,
        opportunity.description,
        opportunity.category,
        opportunity.location
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);

      return matchesCategory && matchesLocation && matchesSearch;
    });

    if (selectedSort === "deadline") {
      filtered.sort((a, b) =>
        new Date(a.deadline) - new Date(b.deadline)
      );
    }

    if (selectedSort === "alphabetical") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (selectedSort === "category") {
      filtered.sort((a, b) =>
        a.category.localeCompare(b.category)
      );
    }

    return filtered;
  }

  // =========================================
  // OPPORTUNITY CARD
  // =========================================

  function createOpportunityCard(opportunity) {
    const isSaved = savedIds.includes(opportunity.id);

    return `
      <article class="opportunity-card">

        <div class="opportunity-card-top">
          <span class="opportunity-type type-${opportunity.category}">
            <i class="bi ${getCategoryIcon(opportunity.category)}"></i>
            ${getCategoryName(opportunity.category)}
          </span>

          <button
            class="save-opportunity ${isSaved ? "is-saved" : ""}"
            type="button"
            data-save="${opportunity.id}"
            aria-label="${isSaved ? "Remove saved opportunity" : "Save opportunity"}"
            aria-pressed="${isSaved}">
            <i class="bi ${isSaved ? "bi-bookmark-heart-fill" : "bi-bookmark"}"></i>
          </button>
        </div>

        <h3>${escapeHTML(opportunity.title)}</h3>

        <p class="opportunity-card-description">
          ${escapeHTML(opportunity.description)}
        </p>

        <div class="opportunity-card-details">
          <span>
            <i class="bi bi-building"></i>
            ${escapeHTML(opportunity.organization)}
          </span>

          <span>
            <i class="bi bi-geo-alt"></i>
            ${escapeHTML(opportunity.location)}
          </span>
        </div>

        <div class="opportunity-card-footer">
          <span class="deadline-label">
            Deadline:
            <strong>${formatDate(opportunity.deadline)}</strong>
          </span>

          <button
            class="opportunity-btn"
            type="button"
            data-details="${opportunity.id}">
            View details
            <i class="bi bi-arrow-right"></i>
          </button>
        </div>

      </article>
    `;
  }

  // =========================================
  // FEATURED OPPORTUNITY
  // =========================================

  function renderFeatured() {
    const featured = opportunities.find(item => item.featured);

    if (!featured) {
      featuredContainer.innerHTML = "";
      return;
    }

    featuredContainer.innerHTML = `
      <article class="featured-card">

        <div class="featured-card-content">

          <span class="featured-label">
            <i class="bi bi-stars"></i>
            FEATURED OPPORTUNITY
          </span>

          <h3>${escapeHTML(featured.title)}</h3>

          <p>${escapeHTML(featured.description)}</p>

          <div class="featured-details">
            <span>
              <i class="bi bi-building"></i>
              ${escapeHTML(featured.organization)}
            </span>

            <span>
              <i class="bi bi-geo-alt"></i>
              ${escapeHTML(featured.location)}
            </span>

            <span>
              <i class="bi bi-calendar3"></i>
              ${formatDate(featured.deadline)}
            </span>
          </div>

        </div>

        <div class="featured-action">
          <button
            class="btn btn-primary"
            type="button"
            data-details="${featured.id}">
            Explore opportunity
            <i class="bi bi-arrow-right"></i>
          </button>
        </div>

      </article>
    `;
  }

  // =========================================
  // RENDER OPPORTUNITIES
  // =========================================

  function renderOpportunities() {
    const filtered = getFilteredOpportunities();

    grid.innerHTML = filtered
      .map(createOpportunityCard)
      .join("");

    getElement("#resultsCount").textContent =
      `${filtered.length} ${filtered.length === 1 ? "opportunity" : "opportunities"}`;

    emptyState.hidden = filtered.length !== 0;
  }

  // =========================================
  // SAVE / REMOVE OPPORTUNITY
  // =========================================

  function toggleSaved(id) {
    const numericId = Number(id);

    if (savedIds.includes(numericId)) {
      savedIds = savedIds.filter(savedId => savedId !== numericId);
      showToast("Opportunity removed from saved items.");
    } else {
      savedIds.push(numericId);
      showToast("Opportunity saved successfully.");
    }

    saveData();
    renderOpportunities();
    renderSaved();
    updateCounters();
    updateDialogSaveButton();
  }

  // =========================================
  // SAVED OPPORTUNITIES
  // =========================================

  function renderSaved() {
    const savedOpportunities = savedIds
      .map(getOpportunity)
      .filter(Boolean);

    if (savedOpportunities.length === 0) {
      savedContainer.innerHTML = `
        <div class="saved-empty">
          <i class="bi bi-bookmark"></i>
          <p>Your saved opportunities will appear here.</p>
        </div>
      `;
      return;
    }

    savedContainer.innerHTML = savedOpportunities.map(opportunity => `
      <div class="saved-item">

        <div class="saved-item-info">
          <strong>${escapeHTML(opportunity.title)}</strong>
          <small>
            ${getCategoryName(opportunity.category)}
            · ${escapeHTML(opportunity.location)}
            · Deadline ${formatDate(opportunity.deadline)}
          </small>
        </div>

        <div class="saved-item-actions">
          <button
            type="button"
            data-details="${opportunity.id}"
            aria-label="View saved opportunity">
            <i class="bi bi-arrow-up-right"></i>
          </button>

          <button
            type="button"
            data-save="${opportunity.id}"
            aria-label="Remove saved opportunity">
            <i class="bi bi-bookmark-dash"></i>
          </button>
        </div>

      </div>
    `).join("");
  }

  // =========================================
  // APPLICATION TRACKER
  // =========================================

  function renderApplications() {
    if (applications.length === 0) {
      applicationBody.innerHTML = `
        <tr>
          <td colspan="5" class="table-empty">
            No applications tracked yet. Open an opportunity and select
            "Track application" to add one.
          </td>
        </tr>
      `;
      return;
    }

    applicationBody.innerHTML = applications.map(application => {
      const opportunity = getOpportunity(application.id);

      if (!opportunity) return "";

      return `
        <tr>
          <td>
            <span class="application-name">
              ${escapeHTML(opportunity.title)}
            </span>
          </td>

          <td>${getCategoryName(opportunity.category)}</td>

          <td>${formatDate(opportunity.deadline)}</td>

          <td>
            <select
              class="application-status"
              data-status="${opportunity.id}"
              aria-label="Application status">
              <option value="Interested" ${application.status === "Interested" ? "selected" : ""}>Interested</option>
              <option value="Preparing" ${application.status === "Preparing" ? "selected" : ""}>Preparing</option>
              <option value="Submitted" ${application.status === "Submitted" ? "selected" : ""}>Submitted</option>
              <option value="Accepted" ${application.status === "Accepted" ? "selected" : ""}>Accepted</option>
              <option value="Not selected" ${application.status === "Not selected" ? "selected" : ""}>Not selected</option>
            </select>
          </td>

          <td>
            <button
              class="application-remove"
              type="button"
              data-remove-application="${opportunity.id}"
              aria-label="Remove application">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function addApplication(id) {
    const numericId = Number(id);

    const alreadyTracked = applications.some(
      application => Number(application.id) === numericId
    );

    if (alreadyTracked) {
      showToast("This opportunity is already in your tracker.");
      return;
    }

    applications.push({
      id: numericId,
      status: "Interested"
    });

    saveData();
    renderApplications();
    updateCounters();

    showToast("Opportunity added to your application tracker.");

    if (dialog.open) {
      dialog.close();
    }

    document.querySelector(".scholarship-section:last-of-type")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function updateApplicationStatus(id, status) {
    const application = applications.find(
      item => Number(item.id) === Number(id)
    );

    if (!application) return;

    application.status = status;

    saveData();
    showToast("Application status updated.");
  }

  function removeApplication(id) {
    applications = applications.filter(
      application => Number(application.id) !== Number(id)
    );

    saveData();
    renderApplications();
    updateCounters();

    showToast("Application removed from tracker.");
  }

  // =========================================
  // OPPORTUNITY DIALOG
  // =========================================

  function openOpportunityDialog(id) {
    const opportunity = getOpportunity(id);

    if (!opportunity) return;

    activeOpportunityId = opportunity.id;

    dialogTitle.textContent = opportunity.title;

    dialogContent.innerHTML = `
      <p class="dialog-description">
        ${escapeHTML(opportunity.details)}
      </p>

      <div class="dialog-info-grid">

        <div class="dialog-info-box">
          <small>Category</small>
          <strong>${getCategoryName(opportunity.category)}</strong>
        </div>

        <div class="dialog-info-box">
          <small>Organization</small>
          <strong>${escapeHTML(opportunity.organization)}</strong>
        </div>

        <div class="dialog-info-box">
          <small>Location</small>
          <strong>${escapeHTML(opportunity.location)}</strong>
        </div>

        <div class="dialog-info-box">
          <small>Deadline</small>
          <strong>${formatDate(opportunity.deadline)}</strong>
        </div>

      </div>

      <div class="dialog-note">
        <i class="bi bi-info-circle"></i>
        This is demonstration content created for the GradeUP project.
        Verify real opportunities and application details with the official provider.
      </div>
    `;

    updateDialogSaveButton();

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function updateDialogSaveButton() {
    const saveButton = getElement("#dialogSave");

    if (!activeOpportunityId) return;

    const isSaved = savedIds.includes(activeOpportunityId);

    saveButton.innerHTML = isSaved
      ? '<i class="bi bi-bookmark-heart-fill"></i> Saved'
      : '<i class="bi bi-bookmark"></i> Save';
  }

  // =========================================
  // EVENT LISTENERS
  // =========================================

  document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".category-btn").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");
      activeCategory = button.dataset.category;

      renderOpportunities();
    });
  });

  searchInput.addEventListener("input", renderOpportunities);
  locationFilter.addEventListener("change", renderOpportunities);
  sortFilter.addEventListener("change", renderOpportunities);

  getElement("#resetFilters").addEventListener("click", () => {
    activeCategory = "all";
    searchInput.value = "";
    locationFilter.value = "all";
    sortFilter.value = "deadline";

    document.querySelectorAll(".category-btn").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.category === "all"
      );
    });

    renderOpportunities();
  });

  // Event delegation for dynamically generated buttons
  document.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    const detailsButton = event.target.closest("[data-details]");
    const removeButton = event.target.closest("[data-remove-application]");

    if (saveButton) {
      toggleSaved(saveButton.dataset.save);
      return;
    }

    if (detailsButton) {
      openOpportunityDialog(detailsButton.dataset.details);
      return;
    }

    if (removeButton) {
      removeApplication(removeButton.dataset.removeApplication);
    }
  });

  applicationBody.addEventListener("change", event => {
    const statusSelect = event.target.closest("[data-status]");

    if (!statusSelect) return;

    updateApplicationStatus(
      statusSelect.dataset.status,
      statusSelect.value
    );
  });

  getElement("#closeDialog").addEventListener("click", () => {
    dialog.close();
  });

  getElement("#dialogCloseBottom").addEventListener("click", () => {
    dialog.close();
  });

  getElement("#dialogSave").addEventListener("click", () => {
    if (activeOpportunityId) {
      toggleSaved(activeOpportunityId);
    }
  });

  getElement("#dialogApply").addEventListener("click", () => {
    if (activeOpportunityId) {
      addApplication(activeOpportunityId);
    }
  });

  // Close dialog when clicking outside its content
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  // =========================================
  // INITIAL RENDER
  // =========================================

  renderFeatured();
  renderOpportunities();
  renderSaved();
  renderApplications();
  updateCounters();

});

