import { useState } from "react";
import Modal from "./Modal.jsx";
import { dateKey } from "../utils/storage.js";

const emptyAssignment = {
  title: "",
  subject: "",
  teacher: "",
  assigned: dateKey(new Date()),
  due: "",
  priority: "Normal",
  description: "",
  instructions: "",
  attachment: "",
  status: "pending"
};

function AssignmentForm(props) {
  const [values, setValues] = useState(props.item || emptyAssignment);
  const [error, setError] = useState("");

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function handleFile(event) {
    const file = event.target.files[0];
    if (file) setValues({ ...values, attachment: file.name });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (values.due < values.assigned) {
      setError("Due date must follow assigned date.");
      return;
    }

    props.onSave({
      ...values,
      id: values.id || "assignment-" + Date.now(),
      title: values.title.trim(),
      teacher: values.teacher.trim(),
      description: values.description.trim(),
      instructions: values.instructions.trim()
    });
  }

  return (
    <Modal
      className="assignment-dialog"
      eyebrow="COURSEWORK"
      title={props.item ? "Edit assignment" : "Add assignment"}
      onClose={props.onClose}
      onSubmit={handleSubmit}
    >
      <div className="form-grid">
        <label className="form-field form-span">
          Assignment title
          <input
            name="title"
            maxLength="100"
            required
            value={values.title}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Subject
          <select name="subject" required value={values.subject} onChange={handleChange}>
            <option value="">Choose subject</option>
            <option>Mathematics</option>
            <option>Physics</option>
            <option>Computer Science</option>
            <option>English</option>
          </select>
        </label>
        <label className="form-field">
          Teacher
          <input
            name="teacher"
            maxLength="80"
            required
            value={values.teacher}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Assigned date
          <input
            name="assigned"
            type="date"
            required
            value={values.assigned}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Due date
          <input name="due" type="date" required value={values.due} onChange={handleChange} />
        </label>
        <label className="form-field">
          Priority
          <select name="priority" value={values.priority} onChange={handleChange}>
            <option>Normal</option>
            <option>High</option>
            <option>Low</option>
          </select>
        </label>
        <label className="form-field form-span">
          Description
          <textarea
            name="description"
            rows="3"
            maxLength="600"
            required
            value={values.description}
            onChange={handleChange}
          ></textarea>
        </label>
        <label className="form-field form-span">
          Instructions
          <input
            name="instructions"
            maxLength="300"
            placeholder="Optional"
            value={values.instructions}
            onChange={handleChange}
          />
        </label>
        <label className="form-field form-span">
          Attachment
          <input type="file" onChange={handleFile} />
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
          Save assignment
        </button>
      </div>
    </Modal>
  );
}

export default AssignmentForm;