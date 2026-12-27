import { useEffect, useRef, useState } from "react";
import { addMaterial, formatSize } from "../utils/materials.js";

const maxSize = 20 * 1024 * 1024;

function UploadForm(props) {
  const [file, setFile] = useState(null);
  const [values, setValues] = useState({ title: "", subject: "", description: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  function chooseFile(event) {
    const newFile = event.target.files[0];
    if (!newFile) return;
    setFile(newFile);
    setError("");
    if (values.title.trim() === "") {
      setValues({ ...values, title: newFile.name.replace(/\.[^.]+$/, "") });
    }
  }

  function closeOutside(event) {
    if (event.target === dialog.current) props.onClose();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!file) {
      setError("Please choose a file first.");
      return;
    }
    if (file.size > maxSize) {
      setError("This file is larger than 20 MB. Please choose a smaller file.");
      return;
    }
    if (values.title.trim() === "") {
      setError("Please add a title and choose a subject.");
      return;
    }

    setSaving(true);
    try {
      await addMaterial({
        title: values.title.trim(),
        subject: values.subject,
        description: values.description.trim(),
        fileName: file.name,
        size: file.size,
        file: file,
        createdAt: Date.now()
      });
      props.onSaved();
    } catch {
      setError("Could not save this file. Please try again in this browser.");
      setSaving(false);
    }
  }

  return (
    <dialog className="upload-dialog" ref={dialog} onClose={props.onClose} onClick={closeOutside}>
      <form onSubmit={handleSubmit}>
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">ADD TO YOUR LIBRARY</p>
            <h2>Upload study material</h2>
          </div>
          <button className="dialog-close" type="button" aria-label="Close" onClick={props.onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <label className="upload-dropzone" htmlFor="material-file">
          <i className="bi bi-cloud-arrow-up"></i>
          <strong>Choose a file to upload</strong>
          <span>PDF, Word, PowerPoint, text or image files</span>
          <small>
            {file ? file.name + " · " + formatSize(file.size) : "Maximum file size: 20 MB"}
          </small>
        </label>
        <input
          id="material-file"
          type="file"
          accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.rtf,.jpg,.jpeg,.png,.webp"
          hidden
          onChange={chooseFile}
        />

        <label className="form-field">
          Material title
          <input
            type="text"
            name="title"
            maxLength="80"
            placeholder="e.g. Chapter 3 – Linear Algebra"
            required
            value={values.title}
            onChange={handleChange}
          />
        </label>
        <label className="form-field">
          Subject
          <select name="subject" required value={values.subject} onChange={handleChange}>
            <option value="" disabled>
              Choose a subject
            </option>
            <option>Mathematics</option>
            <option>Physics</option>
            <option>Computer Science</option>
            <option>English</option>
            <option>Other</option>
          </select>
        </label>
        <label className="form-field">
          Short description
          <span>(optional)</span>
          <textarea
            name="description"
            rows="3"
            maxLength="240"
            placeholder="What is this material about?"
            value={values.description}
            onChange={handleChange}
          ></textarea>
        </label>
        <p className="upload-error" role="alert">
          {error}
        </p>
        <div className="dialog-actions">
          <button className="btn btn-light" type="button" onClick={props.onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {!saving && <i className="bi bi-upload"></i>}
            {saving ? "Saving..." : "Save material"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default UploadForm;