// Student profile: show and save contact information.
function showProfile() {
  const app = window.GradeUP;
  const key = "gradeup.profile.v1";
  const domain = "@student.uni-pr.edu";
  let profile = app.readStorage(key, {
    email: "era.krasniqi@student.uni-pr.edu",
    phone: "",
    address: "Prishtina",
    notifications: "all"
  });

  function get(id) { return document.getElementById(id); }

  function render() {
    get("profile-show-email").textContent = profile.email;
    get("profile-show-phone").textContent = profile.phone || "—";
    get("profile-show-address").textContent = profile.address || "—";
    get("profile-email").value = profile.email;
    get("profile-phone").value = profile.phone;
    get("profile-address").value = profile.address;
    get("profile-notifications").value = profile.notifications;
  }

  get("student-profile-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const email = get("profile-email").value.trim().toLowerCase();
    if (!email.endsWith(domain)) {
      get("student-profile-error").textContent = "Use an email ending in " + domain;
      return;
    }
    get("student-profile-error").textContent = "";
    const newProfile = {
      email: email,
      phone: get("profile-phone").value.trim(),
      address: get("profile-address").value.trim(),
      notifications: get("profile-notifications").value
    };
    if (app.writeStorage(key, newProfile)) {
      profile = newProfile;
      render();
      app.toast("Profile saved.");
    }
  });

  render();
}
showProfile();