// Contact form: check the fields and show a message.
function startContact() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (name === "" || message.length < 10) {
      status.textContent = "Write your name and a message of at least 10 characters.";
      status.classList.add("error");
      return;
    }

    status.classList.remove("error");
    status.textContent = "Thank you, " + name + "! This is a demo, so the message was not sent.";
    form.reset();
  });
}
startContact();
