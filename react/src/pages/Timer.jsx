import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import TimerRing from "../components/TimerRing.jsx";
import { dateKey, readStorage, writeStorage } from "../utils/storage.js";
import "../css/timer.css";

const timerKey = "gradeup-study-timer";

const modes = {
  focus: {
    seconds: 25 * 60,
    button: "Focus",
    icon: "bi bi-book",
    title: "Time to focus",
    label: "FOCUS SESSION",
    caption: "You've got this."
  },
  short: {
    seconds: 5 * 60,
    button: "Short Break",
    icon: "bi bi-cup-hot",
    title: "Take a short break",
    label: "SHORT BREAK",
    caption: "Breathe. Stretch. Reset."
  },
  long: {
    seconds: 15 * 60,
    button: "Long Break",
    icon: "bi bi-flower1",
    title: "Enjoy a longer break",
    label: "LONG BREAK",
    caption: "You've earned this pause."
  }
};

const routine = [
  { number: "01", title: "Focus", text: "25 minutes of study", time: "25 min" },
  { number: "02", title: "Short break", text: "Rest and recharge", time: "5 min" },
  { number: "03", title: "Long break", text: "After 4 focus sessions", time: "15 min" }
];

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  return String(minutes).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
}

function readCompleted() {
  const today = dateKey(new Date());
  const saved = readStorage(timerKey, { date: today, completed: 0 });
  return saved.date === today ? saved.completed : 0;
}

function getNote(completed) {
  if (completed === 0) return "Complete your first focus session to get started.";
  if (completed >= 4) return "Amazing work! You've reached today's 4-session goal.";
  const left = 4 - completed;
  return (
    left + " more focus " + (left === 1 ? "session" : "sessions") + " until your long break goal."
  );
}

function Timer() {
  const [mode, setMode] = useState("focus");
  const [remaining, setRemaining] = useState(modes.focus.seconds);
  const [endTime, setEndTime] = useState(null);
  const [completed, setCompleted] = useState(readCompleted);
  const [sessions, setSessions] = useState(0);

  const current = modes[mode];
  const running = endTime !== null;
  const isBreak = mode !== "focus";

  useEffect(() => {
    if (!endTime) return;

    const interval = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) {
        clearInterval(interval);
        finishTimer();
      }
    }, 250);

    return () => clearInterval(interval);
  }, [endTime]);

  useEffect(() => {
    document.title = formatTime(remaining) + " | Study Timer";
    return () => {
      document.title = "GradeUP";
    };
  }, [remaining]);

  function changeMode(newMode) {
    setMode(newMode);
    setRemaining(modes[newMode].seconds);
    setEndTime(null);
  }

  function finishTimer() {
    if (isBreak) {
      changeMode("focus");
      window.alert("Break complete! Ready to focus again?");
      return;
    }

    const newCompleted = completed + 1;
    const newSessions = sessions + 1;
    setCompleted(newCompleted);
    setSessions(newSessions);
    writeStorage(timerKey, { date: dateKey(new Date()), completed: newCompleted });
    changeMode(newSessions % 4 === 0 ? "long" : "short");
    window.alert("Focus session complete! Time for a break.");
  }

  function toggleTimer() {
    if (running) {
      setEndTime(null);
    } else {
      setEndTime(Date.now() + remaining * 1000);
    }
  }

  function resetTimer() {
    changeMode(mode);
  }

  function skipSession() {
    if (isBreak) {
      changeMode("focus");
    } else {
      changeMode(sessions > 0 && sessions % 4 === 0 ? "long" : "short");
    }
  }

  let status = "Ready when you are";
  if (isBreak) status = "Break time";
  if (running) status = "Session in progress";

  let statusClass = "timer-status";
  if (running && !isBreak) statusClass += " is-running";
  if (isBreak) statusClass += " is-break";

  let startText = isBreak ? "Start break" : "Start focus";
  if (remaining < current.seconds) startText = "Resume timer";
  if (running) startText = "Pause timer";

  return (
    <DashboardLayout
      name="timer"
      title="Study Timer"
      footer="Your personal space to learn and grow."
    >
      <section className="page-heading study-heading">
        <div>
          <p className="eyebrow">MAKE EVERY MINUTE COUNT</p>
          <h1>
            Study Timer <span>✦</span>
          </h1>
          <p className="page-subtitle">A little focus now can make a big difference later.</p>
        </div>
        <div className="study-heading-note">
          <i className="bi bi-lightbulb"></i>
          <span>Stay focused. Take breaks. Repeat.</span>
        </div>
      </section>

      <section className="timer-layout">
        <article className="timer-card">
          <div className="timer-card-top">
            <div>
              <p className="eyebrow">YOUR FOCUS SPACE</p>
              <h2>{current.title}</h2>
            </div>
            <span className={statusClass}>
              <span></span> {status}
            </span>
          </div>

          <div className="timer-mode-switch">
            {Object.keys(modes).map((name) => (
              <button
                className={mode === name ? "mode-button is-selected" : "mode-button"}
                type="button"
                key={name}
                onClick={() => changeMode(name)}
              >
                <i className={modes[name].icon}></i>
                {modes[name].button}
              </button>
            ))}
          </div>

          <TimerRing
            isBreak={isBreak}
            progress={(current.seconds - remaining) / current.seconds}
            label={current.label}
            time={formatTime(remaining)}
            caption={current.caption}
          />

          <div className="timer-controls">
            <button
              className="timer-reset"
              type="button"
              aria-label="Reset timer"
              onClick={resetTimer}
            >
              <i className="bi bi-arrow-counterclockwise"></i>
            </button>
            <button className="timer-start" type="button" onClick={toggleTimer}>
              <i className={running ? "bi bi-pause-fill" : "bi bi-play-fill"}></i>
              <span>{startText}</span>
            </button>
            <button
              className="timer-skip"
              type="button"
              aria-label="Skip session"
              onClick={skipSession}
            >
              <i className="bi bi-skip-forward-fill"></i>
            </button>
          </div>

          <p className="timer-hint">
            <i className="bi bi-info-circle"></i>
            Put distractions aside and give this session your full attention.
          </p>
        </article>

        <aside className="timer-side">
          <article className="side-info-card today-card">
            <div className="side-card-heading">
              <div className="side-icon green-icon">
                <i className="bi bi-trophy"></i>
              </div>
              <span className="eyebrow">TODAY'S PROGRESS</span>
            </div>
            <h3>You're building momentum</h3>
            <div className="focus-count">
              <strong>{completed}</strong>
              <span>
                focus sessions
                <br />
                completed today
              </span>
            </div>
            <div className="mini-progress-track">
              <span style={{ width: Math.min(completed / 4, 1) * 100 + "%" }}></span>
            </div>
            <p className="progress-note">{getNote(completed)}</p>
          </article>

          <article className="side-info-card routine-card">
            <div className="side-card-heading">
              <div className="side-icon lavender-icon">
                <i className="bi bi-clock-history"></i>
              </div>
              <span className="eyebrow">POMODORO ROUTINE</span>
            </div>
            <h3>Find your rhythm</h3>
            {routine.map((step) => (
              <div className="routine-step" key={step.number}>
                <span className="routine-number">{step.number}</span>
                <span>
                  <strong>{step.title}</strong>
                  <small>{step.text}</small>
                </span>
                <b>{step.time}</b>
              </div>
            ))}
          </article>

          <div className="gentle-reminder">
            <i className="bi bi-stars"></i>
            <p>
              <strong>Remember</strong>
              <br />
              Progress is made one focused session at a time.
            </p>
          </div>
        </aside>
      </section>
    </DashboardLayout>
  );
}

export default Timer;
