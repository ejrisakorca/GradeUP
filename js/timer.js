

(function () {

    "use strict";

    // Timer durations
    const MODES = {

        focus: {
            seconds: 25 * 60,
            title: "Time to focus",
            kicker: "FOCUS SESSION",
            caption: "You've got this."
        },

        short: {
            seconds: 5 * 60,
            title: "Take a short break",
            kicker: "SHORT BREAK",
            caption: "Breathe. Stretch. Reset."
        },

        long: {
            seconds: 15 * 60,
            title: "Enjoy a longer break",
            kicker: "LONG BREAK",
            caption: "You've earned this pause."
        }

    };


    // Elements
    const $ = (id) => document.getElementById(id);

    const timeDisplay = $("timer-time");
    const titleDisplay = $("session-title");
    const kickerDisplay = $("timer-kicker");
    const captionDisplay = $("timer-caption");

    const startButton = $("start-button");
    const statusDisplay = $("timer-status");

    const ring = $("timer-ring");
    const progressCircle = $("timer-progress");

    const countDisplay = $("completed-count");
    const dailyProgress = $("daily-progress");
    const progressNote = $("progress-note");


    // Timer variables
    const CIRCUMFERENCE = 2 * Math.PI * 158;

    let mode = "focus";

    let remaining = MODES[mode].seconds;
    let total = remaining;

    let running = false;
    let endAt = null;

    let interval = null;

    let completed = 0;
    let focusSessionsInCycle = 0;


    // Save daily progress
    const todayKey = new Date().toISOString().slice(0, 10);

    try {

        const saved = JSON.parse(
            localStorage.getItem("gradeup-study-timer") || "{}"
        );

        if (saved.date === todayKey) {
            completed = Number(saved.completed) || 0;
        }

    } catch (error) {

        completed = 0;

    }


    function saveProgress() {

        try {

            localStorage.setItem(
                "gradeup-study-timer",

                JSON.stringify({
                    date: todayKey,
                    completed: completed
                })

            );

        } catch (error) {

            console.log("Progress could not be saved.");

        }

    }


    // Format seconds into MM:SS
    function formatTime(seconds) {

        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        return String(mins).padStart(2, "0") +
               ":" +
               String(secs).padStart(2, "0");

    }


    // Update timer display and circle
    function updateProgress() {

        const percent = total
            ? (total - remaining) / total
            : 0;

        progressCircle.style.strokeDasharray = CIRCUMFERENCE;

        progressCircle.style.strokeDashoffset =
            CIRCUMFERENCE * (1 - percent);

        timeDisplay.textContent = formatTime(remaining);

        timeDisplay.setAttribute(
            "datetime",
            "PT" + remaining + "S"
        );

        document.title =
            formatTime(remaining) + " | Study Timer";

    }


    // Update completed sessions
    function updateDailyProgress() {

        countDisplay.textContent = completed;

        dailyProgress.style.width =
            Math.min(completed / 4, 1) * 100 + "%";


        if (completed === 0) {

            progressNote.textContent =
                "Complete your first focus session to get started.";

        }

        else if (completed < 4) {

            const left = 4 - completed;

            progressNote.textContent =
                left + " more focus " +
                (left === 1 ? "session" : "sessions") +
                " until your long break goal.";

        }

        else {

            progressNote.textContent =
                "Amazing work! You've reached today's 4-session goal.";

        }

    }


    // Update status and button
    function updateStatus() {

        statusDisplay.classList.toggle(
            "is-running",
            running && mode === "focus"
        );

        statusDisplay.classList.toggle(
            "is-break",
            mode !== "focus"
        );


        if (running) {

            statusDisplay.innerHTML =
                "<span></span> Session in progress";

        }

        else if (mode === "focus") {

            statusDisplay.innerHTML =
                "<span></span> Ready when you are";

        }

        else {

            statusDisplay.innerHTML =
                "<span></span> Break time";

        }


        if (running) {

            startButton.innerHTML =
                '<i class="bi bi-pause-fill"></i>' +
                '<span>Pause timer</span>';

        }

        else {

            const label = remaining === total
                ? "Start " + (mode === "focus" ? "focus" : "break")
                : "Resume timer";

            startButton.innerHTML =
                '<i class="bi bi-play-fill"></i>' +
                '<span>' + label + '</span>';

        }

    }


    // Render everything
    function render() {

        const current = MODES[mode];

        titleDisplay.textContent = current.title;

        kickerDisplay.textContent = current.kicker;

        captionDisplay.textContent = current.caption;

        ring.classList.toggle(
            "is-break",
            mode !== "focus"
        );

        updateProgress();

        updateStatus();

        updateDailyProgress();

    }


    // Stop interval
    function stopInterval() {

        if (interval) {
            window.clearInterval(interval);
        }

        interval = null;

    }


    // Pause timer
    function pauseTimer() {

        if (!running) return;

        remaining = Math.max(
            0,
            Math.ceil((endAt - Date.now()) / 1000)
        );

        running = false;

        endAt = null;

        stopInterval();

        render();

    }


    // Timer finished
    function finishTimer() {

        running = false;

        endAt = null;

        stopInterval();

        remaining = 0;

        updateProgress();


        if (mode === "focus") {

            completed++;

            focusSessionsInCycle++;

            saveProgress();

            updateDailyProgress();

            if (focusSessionsInCycle % 4 === 0) {

                setMode("long");

            }

            else {

                setMode("short");

            }

        }

        else {

            setMode("focus");

        }


        // Notification
        if ("Notification" in window &&
            Notification.permission === "granted") {

            new Notification("GradeUP Study Timer", {
                body: mode === "focus"
                    ? "Focus session complete! Take a break."
                    : "Break complete! Time to focus again."
            });

        }

        else {

            alert(
                mode === "focus"
                    ? "Focus session complete! Time for a break."
                    : "Break complete! Ready to focus again?"
            );

        }

    }


    // Timer tick
    function tick() {

        remaining = Math.max(
            0,
            Math.ceil((endAt - Date.now()) / 1000)
        );

        updateProgress();

        if (remaining <= 0) {

            finishTimer();

        }

    }


    // Start / Pause timer
    function startTimer() {

        if (running) {

            pauseTimer();

            return;

        }


        if (remaining <= 0) {

            remaining = total;

        }


        running = true;

        endAt = Date.now() + remaining * 1000;

        render();

        stopInterval();

        interval = window.setInterval(tick, 250);

    }


    // Change timer mode
    function setMode(nextMode) {

        if (!MODES[nextMode]) return;

        stopInterval();

        running = false;

        endAt = null;

        mode = nextMode;

        total = MODES[mode].seconds;

        remaining = total;


        document.querySelectorAll("[data-mode]")
            .forEach(function (button) {

                const selected =
                    button.dataset.mode === mode;

                button.classList.toggle(
                    "is-selected",
                    selected
                );

                button.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

            });


        render();

    }


    // Start button
    startButton.addEventListener(
        "click",
        startTimer
    );


    // Reset button
    $("reset-button").addEventListener(
        "click",
        function () {

            stopInterval();

            running = false;

            endAt = null;

            remaining = total;

            render();

        }
    );


    // Skip button
    $("skip-button").addEventListener(
        "click",
        function () {

            if (mode === "focus") {

                setMode(
                    focusSessionsInCycle > 0 &&
                    focusSessionsInCycle % 4 === 0
                        ? "long"
                        : "short"
                );

            }

            else {

                setMode("focus");

            }

        }
    );


    // Mode buttons
    document.querySelectorAll("[data-mode]")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    setMode(button.dataset.mode);

                }
            );

        });


    // Mobile sidebar
    const menu = $("menu-toggle");

    const backdrop = $("sidebar-backdrop");


    function closeMenu() {

        document.body.classList.remove("sidebar-open");

        if (menu) {

            menu.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }


    if (menu) {

        menu.addEventListener(
            "click",
            function () {

                const opened =
                    document.body.classList.toggle("sidebar-open");

                menu.setAttribute(
                    "aria-expanded",
                    String(opened)
                );

            }
        );

    }


    if (backdrop) {

        backdrop.addEventListener(
            "click",
            closeMenu
        );

    }


    document.querySelectorAll(".sidebar a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                closeMenu
            );

        });


    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeMenu();

            }

        }
    );


    // Current date in topbar
    const date = document.querySelector("[data-current-date]");

    if (date) {

        date.textContent = new Date().toLocaleDateString(
            "en",
            {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric"
            }
        );

    }


    // Initialize timer
    progressCircle.style.strokeDasharray = CIRCUMFERENCE;

    render();

})();
