import { dateKey } from "../utils/storage.js";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDays(month) {
  const days = [];
  for (let i = 0; i < 42; i++) {
    days.push(new Date(month.getFullYear(), month.getMonth(), 1 - month.getDay() + i));
  }
  return days;
}

function MonthGrid(props) {
  const today = dateKey(new Date());

  function getClass(date) {
    const key = dateKey(date);
    let name = "calendar-cell";
    if (date.getMonth() !== props.month.getMonth()) name += " is-muted";
    if (key === today) name += " is-today";
    if (key === props.selectedDate) name += " is-selected";
    return name;
  }

  return (
    <div className="calendar-grid-wrap">
      <div className="calendar-weekdays">
        {weekdays.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className="calendar-grid">
        {getDays(props.month).map((date) => (
          <button
            className={getClass(date)}
            type="button"
            key={dateKey(date)}
            onClick={() => props.onSelect(date)}
          >
            <span className="calendar-date">{date.getDate()}</span>
            {props.events
              .filter((item) => item.date === dateKey(date))
              .map((item) => (
                <span className={"calendar-event event-" + item.type} key={item.id}>
                  {item.title}
                </span>
              ))}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MonthGrid;