import { Link } from "react-router-dom";

function BackLink(props) {
  return (
    <Link className={"detail-back " + props.className} to="/about">
      <i className="bi bi-arrow-left"></i> Back to About Us
    </Link>
  );
}

export default BackLink;
