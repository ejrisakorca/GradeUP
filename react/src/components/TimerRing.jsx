const circleLength = 2 * Math.PI * 158;

function TimerRing(props) {
  return (
    <div className="timer-display-wrap">
      <div className={props.isBreak ? "timer-ring is-break" : "timer-ring"}>
        <svg className="timer-progress" viewBox="0 0 360 360">
          <circle className="timer-ring-track" cx="180" cy="180" r="158" />
          <circle
            className="timer-ring-value"
            cx="180"
            cy="180"
            r="158"
            style={{
              strokeDasharray: circleLength,
              strokeDashoffset: circleLength * (1 - props.progress)
            }}
          />
        </svg>
        <div className="timer-center">
          <span className="timer-kicker">{props.label}</span>
          <time className="timer-time">{props.time}</time>
          <span className="timer-caption">{props.caption}</span>
        </div>
      </div>
    </div>
  );
}

export default TimerRing;
