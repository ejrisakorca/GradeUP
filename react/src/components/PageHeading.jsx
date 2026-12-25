function PageHeading(props) {
  return (
    <section className="page-heading">
      <div>
        <p className="eyebrow">{props.eyebrow}</p>
        <h1>{props.title}</h1>
        <p className="page-subtitle">{props.text}</p>
      </div>
      {props.children}
    </section>
  );
}

export default PageHeading;