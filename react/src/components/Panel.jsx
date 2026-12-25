function Panel(props) {
  return (
    <article className={props.className ? "panel-card " + props.className : "panel-card"}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{props.eyebrow}</p>
          <h2>{props.title}</h2>
        </div>
        {props.action}
      </div>
      {props.children}
    </article>
  );
}

export default Panel;
