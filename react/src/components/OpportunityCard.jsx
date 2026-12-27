import { categories } from "../data/opportunities.js";
import { formatDate } from "../utils/dates.js";

function OpportunityCard(props) {
  const item = props.item;
  const category = categories[item.category];

  return (
    <article className="opportunity-card">
      <div className="opportunity-card-top">
        <span className={"opportunity-type type-" + item.category}>
          <i className={category.icon}></i>
          {category.name}
        </span>
        <button
          className={props.saved ? "save-opportunity is-saved" : "save-opportunity"}
          type="button"
          aria-label={props.saved ? "Remove saved opportunity" : "Save opportunity"}
          onClick={props.onSave}
        >
          <i className={props.saved ? "bi bi-bookmark-heart-fill" : "bi bi-bookmark"}></i>
        </button>
      </div>
      <h3>{item.title}</h3>
      <p className="opportunity-card-description">{item.description}</p>
      <div className="opportunity-card-details">
        <span>
          <i className="bi bi-building"></i>
          {item.organization}
        </span>
        <span>
          <i className="bi bi-geo-alt"></i>
          {item.location}
        </span>
      </div>
      <div className="opportunity-card-footer">
        <span className="deadline-label">
          Deadline: <strong>{formatDate(item.deadline)}</strong>
        </span>
        <button className="opportunity-btn" type="button" onClick={props.onOpen}>
          View details
          <i className="bi bi-arrow-right"></i>
        </button>
      </div>
    </article>
  );
}

export default OpportunityCard;
