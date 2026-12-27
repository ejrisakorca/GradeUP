const menuButton = document.getElementById("menu-button");
const siteHeader = document.querySelector(".site-header");

if (menuButton) {
  menuButton.addEventListener("click", function () {
    const isOpen = siteHeader.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}
