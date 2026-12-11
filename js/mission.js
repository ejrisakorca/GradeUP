
var viewButtons = document.querySelectorAll("[data-view]");
var gradeupContent = document.querySelectorAll(".mission-impact-gradeup");
var traditionalContent = document.querySelectorAll(".mission-impact-traditional");

for (var i = 0; i < viewButtons.length; i++) {
  viewButtons[i].addEventListener("click", function () {
    var selectedView = this.getAttribute("data-view");


    for (var j = 0; j < viewButtons.length; j++) {
      viewButtons[j].classList.remove("is-active");
    }   
    this.classList.add("is-active");


    for (var k = 0; k < gradeupContent.length; k++) {
      gradeupContent[k].hidden = selectedView !== "gradeup";
      traditionalContent[k].hidden = selectedView !== "traditional";
    }
  });
}
