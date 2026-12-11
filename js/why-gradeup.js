
var audienceButtons = document.querySelectorAll("[data-audience]");
var audienceDescription = document.getElementById("why-audience-description");
var benefitOneTitle = document.getElementById("why-benefit-one-title");
var benefitOneText = document.getElementById("why-benefit-one-text");
var benefitTwoTitle = document.getElementById("why-benefit-two-title");
var benefitTwoText = document.getElementById("why-benefit-two-text");
var benefitThreeTitle = document.getElementById("why-benefit-three-title");
var benefitThreeText = document.getElementById("why-benefit-three-text");

for (var i = 0; i < audienceButtons.length; i++) {
  audienceButtons[i].addEventListener("click", function () {
    for (var j = 0; j < audienceButtons.length; j++) {
      audienceButtons[j].classList.remove("is-active");
    }
    this.classList.add("is-active");

    var selectedAudience = this.getAttribute("data-audience");

    if (selectedAudience === "students") {
      audienceDescription.textContent = "GradeUP gives students one clear place to follow grades, deadlines, course materials, and academic progress.";
      benefitOneTitle.textContent = "Live GPA & Progress Tracker";
      benefitOneText.textContent = "Know exactly where you stand in every course with automatic weighted grade breakdowns and semester averages.";
      benefitTwoTitle.textContent = "Zero Missed Deadlines";
      benefitTwoText.textContent = "Smart timeline views organize upcoming exams, lab submissions, and project milestones in one calm interface.";
      benefitThreeTitle.textContent = "Fast & Mobile-Ready";
      benefitThreeText.textContent = "Check exam schedules or newly posted results between lectures on your phone without clunky pinch-to-zoom tables.";
    } else if (selectedAudience === "professors") {
      audienceDescription.textContent = "GradeUP helps professors publish grades, organize course content, and keep students informed without repetitive administrative work.";
      benefitOneTitle.textContent = "Fast Grade Publishing";
      benefitOneText.textContent = "Enter itemized scores and publish accurate results with clear calculations and fewer manual steps.";
      benefitTwoTitle.textContent = "Organized Course Spaces";
      benefitTwoText.textContent = "Keep materials, announcements, assignments, and deadlines together in one structured course workspace.";
      benefitThreeTitle.textContent = "Clear Student Insights";
      benefitThreeText.textContent = "Spot progress and attendance patterns quickly so you can offer help before small issues become larger problems.";
    } else {
      audienceDescription.textContent = "GradeUP gives faculty teams a reliable, connected academic platform that supports collaboration, consistency, and better decisions.";
      benefitOneTitle.textContent = "Connected Academic Data";
      benefitOneText.textContent = "Bring course, grade, attendance, and student information together in a consistent view across departments.";
      benefitTwoTitle.textContent = "Simple Collaboration";
      benefitTwoText.textContent = "Share updates and responsibilities with teaching teams through clear, organized academic workflows.";
      benefitThreeTitle.textContent = "Reliable Reporting";
      benefitThreeText.textContent = "Access consistent reports and progress summaries that support planning without complicated spreadsheets.";
    }
  });
}
