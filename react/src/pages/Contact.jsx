import { useState } from "react";
import "../css/contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "" || message.trim().length < 10) {
      setStatus("Write your name and a message of at least 10 characters.");
      setError(true);
      return;
    }

    setStatus("Thank you, " + name.trim() + "! This is a demo, so the message was not sent.");
    setError(false);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <main>
      <section className="contact">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="text-muted">Have a question about GradeUP? Write to us.</p>

          <div className="contact-grid">
            <div className="card contact-info">
              <h2>Get in touch</h2>
              <ul>
                <li>
                  <i className="bi bi-envelope"></i>
                  <span>info@gradeup.example</span>
                </li>
                <li>
                  <i className="bi bi-telephone"></i>
                  <span>+383 00 000 000</span>
                </li>
                <li>
                  <i className="bi bi-geo-alt"></i>
                  <span>Prishtina, Kosovo</span>
                </li>
                <li>
                  <i className="bi bi-clock"></i>
                  <span>Monday - Friday, 09:00 - 16:00</span>
                </li>
              </ul>
            </div>

            <form className="card contact-form" onSubmit={handleSubmit}>
              <label htmlFor="contact-name">Full name</label>
              <input
                id="contact-name"
                type="text"
                maxLength="80"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />

              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                maxLength="120"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />

              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="5"
                maxLength="1000"
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              ></textarea>

              <p className={error ? "contact-status error" : "contact-status"} role="status">
                {status}
              </p>
              <button className="btn btn-primary" type="submit">
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
