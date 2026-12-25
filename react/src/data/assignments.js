import { dateKey } from "../utils/storage.js";

export const assignmentsKey = "gradeup.assignments.v1";

function day(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return dateKey(date);
}

export const sampleAssignments = [
  {
    id: "math-linear",
    title: "Linear equations set",
    subject: "Mathematics",
    teacher: "Dr. Arben Hoxha",
    assigned: day(-5),
    due: day(2),
    priority: "High",
    description: "Complete problems 1-18.",
    instructions: "Show your working.",
    attachment: "",
    status: "pending"
  },
  {
    id: "physics-lab",
    title: "Lab report: motion",
    subject: "Physics",
    teacher: "Dr. Luan Berisha",
    assigned: day(-8),
    due: day(4),
    priority: "Normal",
    description: "Write the motion experiment report.",
    instructions: "Include a graph and conclusion.",
    attachment: "",
    status: "pending"
  },
  {
    id: "cs-arrays",
    title: "Array sorting exercise",
    subject: "Computer Science",
    teacher: "Prof. Elira Berisha",
    assigned: day(-11),
    due: day(-2),
    priority: "High",
    description: "Compare two sorting approaches.",
    instructions: "Submit source code.",
    attachment: "",
    status: "pending"
  },
  {
    id: "english-essay",
    title: "Essay: modern voices",
    subject: "English",
    teacher: "Ms. Mira Gashi",
    assigned: day(-3),
    due: day(7),
    priority: "Normal",
    description: "Write an analytical essay.",
    instructions: "800-1,000 words.",
    attachment: "",
    status: "pending"
  },
  {
    id: "math-functions",
    title: "Functions revision quiz",
    subject: "Mathematics",
    teacher: "Dr. Arben Hoxha",
    assigned: day(-16),
    due: day(-5),
    priority: "Low",
    description: "Review function notation.",
    instructions: "Completed in class.",
    attachment: "",
    status: "completed"
  }
];
