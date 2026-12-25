import { useState } from "react";
import Modal from "./Modal.jsx";

function EventForm(props) {
  const [values, setValues] = useState({
    title: "",
    type: "class",
    date: props.date,
    start: "",
    end: "",
    location: "",
    description: ""
  });
  const [error, setError] = useState("");

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (values.end <= values.start) {
      setError("End time must follow start time.");
      return;
    }

    props.onSave({
      ...values,
      id: "event-" + Date.now(),
      title: values.title.trim(),
      location: values.location.trim(),
      description: values.description.trim()
    });
  }

  return (
    <Modal
      eyebrow="CALENDAR EVENT"
      title="Add event"
      onClose={props.onClose}
      onSubmit={handleSubmit}
    >
      <div className="form-grid">
        <label className="form-field form-span">
          Event title
          <input
            name="title"
            maxLength="80"
            required
            value={values.title}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Event type
          <select name="type" value={values.type} onChange={handleChange}>
            <option value="class">Class</option>
            <option value="assignment">Assignment</option>
            <option value="exam">Exam</option>
            <option value="meeting">Meeting</option>
            <option value="personal">Personal reminder</option>
          </select>
        </label>
        <label className="form-field">
          Date
          <input name="date" type="date" required value={values.date} onChange={handleChange} />
        </label>
        <label className="form-field">
          Start time
          <input name="start" type="time" required value={values.start} onChange={handleChange} />
        </label>
        <label className="form-field">
          End time
          <input name="end" type="time" required value={values.end} onChange={handleChange} />
        </label>
        <label className="form-field form-span">
          Location
          <input
            name="location"
            maxLength="100"
            required
            value={values.location}
            onChange={handleChange}
          />
        </label>
        <label className="form-field form-span">
          Description
          <textarea
            name="description"
            rows="3"
            maxLength="300"
            value={values.description}
            onChange={handleChange}
          ></textarea>
        </label>
      </div>
      <p className="form-error" role="alert">
        {error}
      </p>
      <div className="dialog-actions">
        <button className="btn btn-quiet" type="button" onClick={props.onClose}>
          Cancel
        </button>
        <button className="btn btn-primary" type="submit">
          Save event
        </button>
      </div>
    </Modal>
  );
}

export default EventForm;