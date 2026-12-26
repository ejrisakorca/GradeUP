import Modal from "./Modal.jsx";
import { categories } from "../data/opportunities.js";
import { formatDate } from "../utils/dates.js";

function OpportunityDetails(props) {
  const item = props.item;

  return (
    <Modal
      className="opportunity-dialog"
      eyebrow="OPPORTUNITY DETAILS"
      title={item.title}
      onClose={props.onClose}
    >
      <div className="details-content">
        <p className="dialog-description">{item.details}</p>
        <div className="dialog-info-grid">
          <div className="dialog-info-box">
            <small>Category</small>
            <strong>{categories[item.category].name}</strong>
          </div>
          <div className="dialog-info-box">
            <small>Organization</small>
            <strong>{item.organization}</strong>
          </div>
          <div className="dialog-info-box">
            <small>Location</small>
            <strong>{item.location}</strong>
          </div>
          <div className="dialog-info-box">
            <small>Deadline</small>
            <strong>{formatDate(item.deadline)}</strong>
          </div>
        </div>
        <div className="dialog-note">
          <i className="bi bi-info-circle"></i> This is demonstration content created for the
          GradeUP project. Verify real opportunities and application details with the official
          provider.
        </div>
      </div>
      <div className="dialog-actions dialog-actions-wrap">
        <button className="btn btn-outline" type="button" onClick={props.onSave}>
          <i className={props.saved ? "bi bi-bookmark-heart-fill" : "bi bi-bookmark"}></i>
          {props.saved ? "Saved" : "Save"}
        </button>
        <div>
          <button className="btn btn-quiet" type="button" onClick={props.onClose}>
            Close
          </button>
          <button className="btn btn-primary" type="button" onClick={props.onTrack}>
            <i className="bi bi-plus-circle"></i>
            Track application
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default OpportunityDetails;
