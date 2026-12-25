function TabButtons(props) {
  const activeClass = props.activeClass || "is-active";

  return (
    <div className={props.className}>
      {props.tabs.map((tab) => (
        <button
          type="button"
          key={tab.id}
          className={props.selected === tab.id ? activeClass : ""}
          onClick={() => props.onSelect(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default TabButtons;
