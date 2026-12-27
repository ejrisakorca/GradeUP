import { dateKey } from "../utils/storage.js";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function ProfessorMonthGrid(props) {
  const month = props.month;
  const today = dateKey(new Date());
  const days = [];

  for (let i = 0; i < 42; i++) {
    days.push(new Date(month.getFullYear(), month.getMonth(), 1 - month.getDay() + i));
  }

  function getClass(date) {
    let name = "calendar-day";
    if (date.getMonth() !== month.getMonth()) name += " muted";
    if (dateKey(date) === today) name += " today";
    return name;
  }

  return (
    <div className="calendar-grid">
      {weekdays.map((name) => (
        <div className="calendar-weekday" key={name}>
          {name}
        </div>
      ))}
      {days.map((date) => (
        <div className={getClass(date)} key={dateKey(date)}>
          <span className="calendar-day-number">{date.getDate()}</span>
          {props.events
            .filter((item) => item.date === dateKey(date))
            .map((item) => (
              <span className={"calendar-event-chip type-" + item.type.toLowerCase()} key={item.id}>
                {item.title}
              </span>
            ))}
        </div>
      ))}
    </div>
  );
}

export default ProfessorMonthGrid;