const startButton = document.getElementById("start");
const today = "minutes " + new Date().toDateString();

let studying = true;
let seconds = 25 * 60;
let timer = null;
let total = Number(localStorage.getItem(today)) || 0;

function show() {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  document.getElementById("time").textContent = m + ":" + s;
  document.getElementById("label").textContent = studying ? "Study time" : "Break";
  document.getElementById("total").textContent = total;
}

function stop() {
  clearInterval(timer);
  timer = null;
  startButton.textContent = "Start";
}

startButton.onclick = function () {
  if (timer) {
    stop();
    return;
  }
  const end = Date.now() + seconds * 1000;
  startButton.textContent = "Pause";

  timer = setInterval(function () {
    seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));

    if (seconds === 0) {
      stop();
      if (studying) {
        total = total + 25;
        localStorage.setItem(today, total);
      }
      studying = !studying;
      seconds = studying ? 25 * 60 : 5 * 60;
    }
    show();
  }, 250);
};

document.getElementById("reset").onclick = function () {
  stop();
  studying = true;
  seconds = 25 * 60;
  show();
};

show();