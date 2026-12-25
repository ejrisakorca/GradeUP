function startStudyTimer() {
  const app = window.GradeUP;
  const storageKey = "gradeup-study-timer";
  const today = app.dateKey(new Date());
  const circleLength = 2 * Math.PI * 158;
  const modes = {
    focus: {
      seconds: 25 * 60,
      title: "Time to focus",
      label: "FOCUS SESSION",
      caption: "You've got this."
    },
    short: {
      seconds: 5 * 60,
      title: "Take a short break",
      label: "SHORT BREAK",
      caption: "Breathe. Stretch. Reset."
    },
    long: {
      seconds: 15 * 60,
      title: "Enjoy a longer break",
      label: "LONG BREAK",
      caption: "You've earned this pause."
    }
  };

  function get(id) {
    return document.getElementById(id);
  }

  const modeButtons = document.querySelectorAll("[data-mode]");
  const saved = app.readStorage(storageKey, { date: today, completed: 0 });
  let completed = saved.date === today ? Number(saved.completed) || 0 : 0;
  let sessions = 0;
  let mode = "focus";
  let remaining = modes.focus.seconds;
  let running = false;
  let endTime = 0;
  let interval = null;

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    return String(minutes).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
  }

  function showTime() {
    const progress = (modes[mode].seconds - remaining) / modes[mode].seconds;
    get("timer-progress").style.strokeDasharray = circleLength;
    get("timer-progress").style.strokeDashoffset = circleLength * (1 - progress);
    get("timer-time").textContent = formatTime(remaining);
    document.title = formatTime(remaining) + " | Study Timer";
  }

  function showStatus() {
    const isBreak = mode !== "focus";
    let status = "Ready when you are";
    if (isBreak) status = "Break time";
    if (running) status = "Session in progress";
    get("timer-status").innerHTML = "<span></span> " + status;
    get("timer-status").classList.toggle("is-running", running && !isBreak);
    get("timer-status").classList.toggle("is-break", isBreak);

    let text = isBreak ? "Start break" : "Start focus";
    if (remaining < modes[mode].seconds) text = "Resume timer";
    if (running) text = "Pause timer";
    const icon = running ? "bi-pause-fill" : "bi-play-fill";
    get("start-button").innerHTML = '<i class="bi ' + icon + '"></i><span>' + text + "</span>";
  }

  function showProgress() {
    const left = 4 - completed;
    let note = left + " more focus " + (left === 1 ? "session" : "sessions") +
      " until your long break goal.";
    if (completed === 0) note = "Complete your first focus session to get started.";
    if (completed >= 4) note = "Amazing work! You've reached today's 4-session goal.";
    get("completed-count").textContent = completed;
    get("daily-progress").style.width = Math.min(completed / 4, 1) * 100 + "%";
    get("progress-note").textContent = note;
  }

  function stopTimer() {
    clearInterval(interval);
    running = false;
  }

  function setMode(newMode) {
    stopTimer();
    mode = newMode;
    remaining = modes[mode].seconds;
    get("session-title").textContent = modes[mode].title;
    get("timer-kicker").textContent = modes[mode].label;
    get("timer-caption").textContent = modes[mode].caption;
    get("timer-ring").classList.toggle("is-break", mode !== "focus");
    for (let i = 0; i < modeButtons.length; i++) {
      const selected = modeButtons[i].getAttribute("data-mode") === mode;
      modeButtons[i].classList.toggle("is-selected", selected);
      modeButtons[i].setAttribute("aria-pressed", String(selected));
    }
    showTime();
    showStatus();
  }

  function finishTimer() {
    if (mode !== "focus") {
      setMode("focus");
      alert("Break complete! Ready to focus again?");
      return;
    }
    completed++;
    sessions++;
    app.writeStorage(storageKey, { date: today, completed: completed });
    showProgress();
    setMode(sessions % 4 === 0 ? "long" : "short");
    alert("Focus session complete! Time for a break.");
  }

  function updateTime() {
    remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    showTime();
    if (remaining === 0) finishTimer();
  }

  get("start-button").addEventListener("click", function () {
    if (running) {
      stopTimer();
    } else {
      running = true;
      endTime = Date.now() + remaining * 1000;
      interval = setInterval(updateTime, 250);
    }
    showStatus();
  });

  get("reset-button").addEventListener("click", function () {
    setMode(mode);
  });

  get("skip-button").addEventListener("click", function () {
    if (mode !== "focus") {
      setMode("focus");
    } else {
      setMode(sessions > 0 && sessions % 4 === 0 ? "long" : "short");
    }
  });

  for (let i = 0; i < modeButtons.length; i++) {
    modeButtons[i].addEventListener("click", function () {
      setMode(modeButtons[i].getAttribute("data-mode"));
    });
  }

  setMode("focus");
  showProgress();
}
startStudyTimer();
