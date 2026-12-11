
var yearButtons = document.querySelectorAll("[data-year]");
var roadmapCards = document.querySelectorAll("[data-roadmap]");

for (var i = 0; i < yearButtons.length; i++) {
  yearButtons[i].addEventListener("click", function () {
    var selectedYear = this.getAttribute("data-year");

    for (var j = 0; j < yearButtons.length; j++) {
      yearButtons[j].classList.remove("is-active");
    }
    this.classList.add("is-active");

    for (var k = 0; k < roadmapCards.length; k++) {
      if (roadmapCards[k].getAttribute("data-roadmap") === selectedYear) {
        roadmapCards[k].hidden = false;
      } else {
        roadmapCards[k].hidden = true;
      }
    }
  });
}


