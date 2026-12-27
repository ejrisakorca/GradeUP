import { dateKey } from "../utils/storage.js";

const today = dateKey(new Date());

export const classesKey = "gradeup.professor.classes.v1";
export const studentsKey = "gradeup.professor.students.v1";
export const professorAssignmentsKey = "gradeup.professor.assignments.v1";
export const professorGradesKey = "gradeup.professor.grades.v1";
export const professorAttendanceKey = "gradeup.professor.attendance.v1";
export const professorProfileKey = "gradeup.professor.profile.v1";

export const sampleClasses = [
  {
    id: "c1",
    name: "Mathematics - Semester 1",
    subject: "Mathematics",
    room: "Room 204",
    year: "2026-27"
  },
  {
    id: "c2",
    name: "Physics - Semester 1",
    subject: "Physics",
    room: "Science Lab 2",
    year: "2026-27"
  }
];

export const sampleStudents = [
  {
    id: "s1",
    name: "Arta Hoxha",
    email: "arta.hoxha@student.uni-pr.edu",
    classId: "c1",
    score: 92
  },
  {
    id: "s2",
    name: "Dardan Hoxha",
    email: "dardan.hoxha@student.uni-pr.edu",
    classId: "c1",
    score: 89
  },
  {
    id: "s3",
    name: "Lira Mehmeti",
    email: "lira.mehmeti@student.uni-pr.edu",
    classId: "c2",
    score: 91
  }
];

export const sampleProfessorAssignments = [
  { id: "a1", title: "Linear equations practice", classId: "c1", due: today, status: "Open" },
  { id: "a2", title: "Motion lab report", classId: "c2", due: today, status: "Open" }
];

export const sampleProfessorGrades = [
  { id: "g1", studentName: "Arta Hoxha", subject: "Mathematics", score: 92 },
  { id: "g2", studentName: "Dardan Hoxha", subject: "Mathematics", score: 89 }
];

export const sampleProfessorProfile = {
  name: "Prof. Arta Kelmendi",
  title: "Professor - Mathematics",
  email: "professor@uni-pr.edu",
  phone: "+1 (555) 218-4600",
  office: "Faculty Building - Room 204"
};

export function getClassName(classes, id) {
  const found = classes.find((item) => item.id === id);
  return found ? found.name : "Unassigned";
}