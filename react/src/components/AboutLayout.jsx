import AboutNav from "./AboutNav.jsx";

function AboutLayout(props) {
  return (
    <main className={props.name + "-main"}>
      <section className={"about-detail " + props.name + "-page"}>
        <div className="detail-blob detail-blob-one"></div>
        <div className="detail-blob detail-blob-two"></div>

        <div className="container">
          {props.children}
          <AboutNav />
        </div>
      </section>
    </main>
  );
}

export default AboutLayout;
