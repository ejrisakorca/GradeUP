import { useState } from "react";
import Modal from "./Modal.jsx";

function ProfessorEventForm(props) {
  const [values, setValues] = useState({
    title: "",
    type: "Class",
    classId: "",
    date: props.date,
    time: "",
    location: "",
    notes: ""
  });
  const [error, setError] = useState("");

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (values.title.trim() === "") {
      setError("Write a title for the event.");
      return;
    }

    props.onSave({
      ...values,
      id: "event-" + Date.now(),
      title: values.title.trim(),
      location: values.location.trim(),
      notes: values.notes.trim()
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
        <label className="form-field form-field-wide">
          Event title
          <input
            name="title"
            maxLength="100"
            required
            value={values.title}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Type
          <select name="type" value={values.type} onChange={handleChange}>
            <option>Class</option>
            <option>Meeting</option>
            <option>Deadline</option>
            <option>Other</option>
          </select>
        </label>
        <label className="form-field">
          Class (optional)
          <select name="classId" value={values.classId} onChange={handleChange}>
            <option value="">No class</option>
            {props.classes.map((item) => (
              <option value={item.id} key={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          Date
          <input name="date" type="date" required value={values.date} onChange={handleChange} />
        </label>
        <label className="form-field">
          Time
          <input name="time" type="time" required value={values.time} onChange={handleChange} />
        </label>
        <label className="form-field">
          Location
          <input name="location" maxLength="60" value={values.location} onChange={handleChange} />
        </label>
        <label className="form-field">
          Notes
          <input name="notes" maxLength="240" value={values.notes} onChange={handleChange} />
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

export default ProfessorEventForm;