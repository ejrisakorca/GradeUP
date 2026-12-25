import Modal from "./Modal.jsx";
import { formatDate } from "../utils/dates.js";

function AssignmentDetails(props) {
  const item = props.item;

  return (
    <Modal eyebrow="ASSIGNMENT DETAILS" title={item.title} onClose={props.onClose}>
      <div className="details-content">
        {item.subject} with {item.teacher}. Due {formatDate(item.due)}.{" "}
        {item.description || "No description."}
      </div>
      <div className="dialog-actions dialog-actions-wrap">
        <button className="btn btn-danger-outline" type="button" onClick={props.onDelete}>
          <i className="bi bi-trash3"></i>
          Delete
        </button>
        <div>
          <button className="btn btn-quiet" type="button" onClick={props.onClose}>
            Close
          </button>
          <button className="btn btn-outline" type="button" onClick={props.onEdit}>
            <i className="bi bi-pencil"></i>
            Edit
          </button>
          <button className="btn btn-primary" type="button" onClick={props.onToggle}>
            {item.status === "completed" ? "Mark pending" : "Mark complete"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default AssignmentDetails;