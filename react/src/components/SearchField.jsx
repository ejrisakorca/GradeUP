function SearchField(props) {
  return (
    <label className="search-field">
      <i className="bi bi-search"></i>
      <input
        type="search"
        aria-label={props.placeholder}
        placeholder={props.placeholder}
        value={props.value}
        onChange={(event) => props.onChange(event.target.value)}
      />
    </label>
  );
}

export default SearchField;
