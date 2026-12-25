function StatCard(props) {
  return (
    <div className={props.column || "col-12 col-sm-6 col-xl-3"}>
      <article className="metric-card">
        <div className={"metric-icon " + props.color}>
          <i className={props.icon}></i>
        </div>
        <p>{props.title}</p>
        <strong>
          {props.value}
          {props.unit && <small className="metric-unit">{props.unit}</small>}
        </strong>
        <small>{props.text}</small>
      </article>
    </div>
  );
}

export default StatCard;
