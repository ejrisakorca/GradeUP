import { useState } from "react";
import Panel from "./Panel.jsx";

function GradeCalculator() {
  const [values, setValues] = useState({
    current: "7.7",
    done: "70",
    expected: "9",
    upcoming: "30"
  });
  const [result, setResult] = useState("Enter your values to see a projection.");

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const current = Number(values.current);
    const done = Number(values.done);
    const expected = Number(values.expected);
    const upcoming = Number(values.upcoming);
    const average = (current * done + expected * upcoming) / (done + upcoming);
    setResult("Projected average: " + average.toFixed(1) + " / 10");
  }

  return (
    <Panel
      className="calculator-card"
      eyebrow="PLAN AHEAD"
      title="Projected average"
      action={
        <span className="metric-icon icon-gold">
          <i className="bi bi-calculator"></i>
        </span>
      }
    >
      <p className="text-muted">
        Estimate your result by combining your current average with an upcoming grade.
      </p>
      <form className="calculator-form" onSubmit={handleSubmit}>
        <label className="form-field">
          Current average
          <input
            name="current"
            type="number"
            min="5"
            max="10"
            step="0.1"
            required
            value={values.current}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Completed weight (%)
          <input
            name="done"
            type="number"
            min="0"
            max="100"
            step="1"
            required
            value={values.done}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Expected grade (5–10)
          <input
            name="expected"
            type="number"
            min="5"
            max="10"
            step="0.1"
            required
            value={values.expected}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Upcoming grade weight (%)
          <input
            name="upcoming"
            type="number"
            min="1"
            max="100"
            step="1"
            required
            value={values.upcoming}
            onChange={handleChange}
          />
        </label>
        <p className="form-error form-span"></p>
        <button className="btn btn-primary form-span" type="submit">
          Calculate projection
        </button>
      </form>
      <div className="calculator-result" role="status">
        {result}
      </div>
    </Panel>
  );
}

export default GradeCalculator;
