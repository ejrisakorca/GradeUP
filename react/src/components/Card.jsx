import { Link } from "react-router-dom";

function Card(props) {
  return (
    <Link to={props.link || "/login?next=" + props.title.toLowerCase()}>
      <article className="card">
        <i className={props.icon}></i>
        <h3>{props.title}</h3>
        <p>{props.text}</p>
      </article>
    </Link>
  );
}

export default Card;
