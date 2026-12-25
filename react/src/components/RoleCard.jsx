function RoleCard(props) {
  return (
    <button
      type="button"
      className={props.selected ? "card role-card selected" : "card role-card"}
      onClick={props.onClick}
    >
      <i className={props.icon}></i>
      <h3>{props.title}</h3>
      <p>{props.text}</p>
    </button>
  );
}

export default RoleCard;
