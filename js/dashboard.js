function startDashboard() {
  function get(id) {
    return document.getElementById(id);
  }

  function toast(message, type) {
    const area = get("toast-region");
    if (!area) return;
    const box = document.createElement("div");
    box.className = "app-toast" + (type === "error" ? " toast-error" : "");
    box.textContent = message;
    area.appendChild(box);
    setTimeout(function () {
      box.remove();
    }, 4000);
  }

  function dateKey(date) {
    const monthNumber = date.getMonth() + 1;
    const dayNumber = date.getDate();
    const month = (monthNumber < 10 ? "0" : "") + monthNumber;
    const day = (dayNumber < 10 ? "0" : "") + dayNumber;
    return date.getFullYear() + "-" + month + "-" + day;
  }
  function parseDate(value) {
    const parts = value.split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }
  function formatDate(value, options) {
    if (!value) return "—";
    const date = new Date(value + "T12:00:00");
    return date.toLocaleDateString("en", options || { month: "short", day: "numeric", year: "numeric" });
  }
  function escapeHTML(value) {
    return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function readStorage(key, sample) {
    const saved = localStorage.getItem(key);
    if (!saved) {
      localStorage.setItem(key, JSON.stringify(sample));
      return sample;
    }
    try {
      return JSON.parse(saved);
    }
    catch (error) {
      toast("Saved data could not be read.", "error");
      return sample;
    }
  }
  function readObject(key, sample) {
    return readStorage(key, sample);
  }
  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      toast("Your browser could not save this change.", "error");
      return false;
    }
  }
  function createSampleAssignments() {
    const today = new Date();
    function day(offset) {
      const date = new Date(today);
      date.setDate(date.getDate() + offset);
      return dateKey(date);
    }
    return [
      {
        id: "math-linear",
        title: "Linear equations set",
        subject: "Mathematics",
        teacher: "Dr. Arben Hoxha",
        assigned: day(-5),
        due: day(2),
        priority: "High",
        description: "Complete problems 1-18.",
        instructions: "Show your working.",
        attachment: "",
        status: "pending"
      },
      {
        id: "physics-lab",
        title: "Lab report: motion",
        subject: "Physics",
        teacher: "Dr. Luan Berisha",
        assigned: day(-8),
        due: day(4),
        priority: "Normal",
        description: "Write the motion experiment report.",
        instructions: "Include a graph and conclusion.",
        attachment: "",
        status: "pending"
      },
      {
        id: "cs-arrays",
        title: "Array sorting exercise",
        subject: "Computer Science",
        teacher: "Prof. Elira Berisha",
        assigned: day(-11),
        due: day(-2),
        priority: "High",
        description: "Compare two sorting approaches.",
        instructions: "Submit source code.",
        attachment: "",
        status: "pending"
      },
      {
        id: "english-essay",
        title: "Essay: modern voices",
        subject: "English",
        teacher: "Ms. Mira Gashi",
        assigned: day(-3),
        due: day(7),
        priority: "Normal",
        description: "Write an analytical essay.",
        instructions: "800-1,000 words.",
        attachment: "",
        status: "pending"
      },
      {
        id: "math-functions",
        title: "Functions revision quiz",
        subject: "Mathematics",
        teacher: "Dr. Arben Hoxha",
        assigned: day(-16),
        due: day(-5),
        priority: "Low",
        description: "Review function notation.",
        instructions: "Completed in class.",
        attachment: "",
        status: "completed"
      }
    ];
  }

  const menu = get("menu-toggle");
  const backdrop = get("sidebar-backdrop");
  function closeMenu() {
    document.body.classList.remove("sidebar-open");
    if (menu) menu.setAttribute("aria-expanded", "false");
  }
  if (menu) menu.addEventListener("click", function () {
    const isOpen = document.body.classList.toggle("sidebar-open");
    menu.setAttribute("aria-expanded", String(isOpen));
  });
  if (backdrop) backdrop.addEventListener("click", closeMenu);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });
  const date = document.querySelector("[data-current-date]");
  if (date) date.textContent = new Date().toLocaleDateString("en", {
    weekday: "short", month: "short", day: "numeric", year: "numeric"
  });
  const links = document.querySelectorAll(".sidebar a");
  for (let i = 0; i < links.length; i++) links[i].addEventListener("click", closeMenu);
  const toastButtons = document.querySelectorAll("[data-toast]");
  for (let i = 0; i < toastButtons.length; i++) {
    toastButtons[i].addEventListener("click", function () {
      toast(toastButtons[i].getAttribute("data-toast"));
    });
  }
  const closeButtons = document.querySelectorAll("[data-close-dialog]");
  for (let i = 0; i < closeButtons.length; i++) {
    closeButtons[i].addEventListener("click", function () {
      const dialog = closeButtons[i].closest("dialog");
      if (dialog) dialog.close();
    });
  }

  window.GradeUP = {
    dateKey: dateKey, parseDate: parseDate, formatDate: formatDate,
    escapeHTML: escapeHTML, escapeText: escapeHTML,
    readStorage: readStorage, readObject: readObject, writeStorage: writeStorage,
    read: readStorage, save: writeStorage,
    createSampleAssignments: createSampleAssignments, toast: toast
  };
}
startDashboard();
