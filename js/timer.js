const lengths = { focus: 25, short: 5, long: 15 };
const key = "study " + new Date().toDateString();
const stats = JSON.parse(localStorage.getItem(key)) || { sessions: 0, minutes: 0 };

let mode = "focus";
let seconds = 25 * 60;
let timer = null;

function el(id) {
  return document.getElementById(id);
}

function show() {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");

  el("time").textContent = m + ":" + s;
  el("label").textContent = mode === "focus" ? "FOCUS SESSION" : "BREAK";
  el("length").textContent = lengths[mode] + " min";
  el("start").textContent = timer ? "pause" : "start";
  el("sessions").textContent = stats.sessions;
  el("focused").textContent = stats.minutes + "m";

  document.querySelectorAll(".mode").forEach(function (button) {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function setMode(newMode) {
  stop();
  mode = newMode;
  seconds = lengths[mode] * 60;
  show();
}

// ruan minutat dhe kalon te pushimi
function finish() {
  const minutes = Math.floor((lengths[mode] * 60 - seconds) / 60);

  if (mode === "focus" && minutes > 0) {
    stats.sessions++;
    stats.minutes += minutes;
    localStorage.setItem(key, JSON.stringify(stats));
    setMode(stats.sessions % 4 === 0 ? "long" : "short");
  } else {
    setMode("focus");
  }
}

el("start").onclick = function () {
  if (timer) {
    stop();
  } else {
    const end = Date.now() + seconds * 1000;
    timer = setInterval(function () {
      seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      if (seconds === 0) finish();
      else show();
    }, 250);
  }
  show();
};

el("reset").onclick = function () {
  setMode(mode);
};

el("done").onclick = finish;

el("minus").onclick = function () {
  lengths[mode] = Math.max(1, lengths[mode] - 5);
  setMode(mode);
};

el("plus").onclick = function () {
  lengths[mode] = Math.min(90, lengths[mode] + 5);
  setMode(mode);
};

document.querySelectorAll(".mode").forEach(function (button) {
  button.onclick = function () {
    setMode(button.dataset.mode);
  };
});

show();