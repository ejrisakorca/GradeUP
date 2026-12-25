function EmptyState(props) {
  return (
    <div className="empty-state">
      <i className={props.icon}></i>
      <h3>{props.title}</h3>
      <p>{props.text}</p>
    </div>
  );
}

export default EmptyState;
