export const savedKey = "gradeupSavedOpportunities";
export const applicationsKey = "gradeupApplications";

export const categories = {
  scholarship: { name: "Scholarship", label: "Scholarships", icon: "bi bi-award" },
  internship: { name: "Internship", label: "Internships", icon: "bi bi-briefcase" },
  exchange: { name: "Exchange", label: "Exchange", icon: "bi bi-globe" },
  competition: { name: "Competition", label: "Competitions", icon: "bi bi-trophy" },
  workshop: { name: "Workshop", label: "Workshops", icon: "bi bi-lightbulb" },
  volunteering: { name: "Volunteering", label: "Volunteering", icon: "bi bi-heart" }
};

export const statuses = ["Interested", "Preparing", "Submitted", "Accepted", "Not selected"];

export const opportunities = [
  {
    id: 1,
    title: "Future Leaders Scholarship",
    category: "scholarship",
    organization: "GradeUP Demo Foundation",
    location: "Europe",
    deadline: "2027-02-15",
    description:
      "A demonstration scholarship opportunity for students who want to develop their academic skills and take part in educational activities.",
    details:
      "This sample opportunity represents an academic scholarship. Check the official provider's requirements, eligibility criteria and application process before applying."
  },
  {
    id: 2,
    title: "Junior Web Developer Internship",
    category: "internship",
    organization: "Digital Skills Program",
    location: "Remote",
    deadline: "2027-01-30",
    description:
      "A sample internship for students interested in web development, teamwork and practical software projects.",
    details:
      "The demonstration internship focuses on introductory web development activities, collaboration and building practical project experience."
  },
  {
    id: 3,
    title: "European Student Exchange",
    category: "exchange",
    organization: "Student Mobility Network",
    location: "Europe",
    deadline: "2027-03-10",
    description:
      "Explore a sample student exchange experience focused on international learning and cultural collaboration.",
    details:
      "This sample listing represents a student mobility opportunity. Actual destinations, eligibility and funding depend on the official program."
  },
  {
    id: 4,
    title: "Young Innovators Challenge",
    category: "competition",
    organization: "Innovation Community",
    location: "Kosovo",
    deadline: "2027-02-05",
    description:
      "A demonstration challenge where students can present creative ideas and work on innovative solutions.",
    details:
      "The sample competition encourages creative thinking, presentation skills and collaboration between students."
  },
  {
    id: 5,
    title: "Introduction to UI/UX Design",
    category: "workshop",
    organization: "Creative Learning Hub",
    location: "Remote",
    deadline: "2027-01-25",
    description:
      "A sample workshop introducing user experience, interface design and creative problem-solving.",
    details:
      "This demonstration workshop introduces basic design concepts, user-centered thinking and interface planning."
  },
  {
    id: 6,
    title: "Academic Excellence Award",
    category: "scholarship",
    organization: "Education Support Program",
    location: "Kosovo",
    deadline: "2027-03-20",
    description:
      "A sample academic award designed to represent opportunities supporting students and their educational goals.",
    details:
      "This is a demonstration listing. Check the official provider for any real academic requirements or award conditions."
  },
  {
    id: 7,
    title: "Digital Marketing Internship",
    category: "internship",
    organization: "NextGen Learning",
    location: "Remote",
    deadline: "2027-02-22",
    description:
      "A sample opportunity for students interested in communication, digital content and marketing.",
    details:
      "The demonstration internship represents an introductory learning experience in digital communication and marketing."
  },
  {
    id: 8,
    title: "Community Volunteering Program",
    category: "volunteering",
    organization: "Youth Action Network",
    location: "Kosovo",
    deadline: "2027-04-01",
    description:
      "A sample volunteering opportunity focused on community engagement, teamwork and social responsibility.",
    details:
      "This demonstration program represents ways students can participate in community activities and develop practical skills."
  }
];
