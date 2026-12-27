import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import PublicLayout from "./components/PublicLayout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import WhoWeAre from "./pages/WhoWeAre.jsx";
import OurMission from "./pages/OurMission.jsx";
import OurVision from "./pages/OurVision.jsx";
import WhyGradeUP from "./pages/WhyGradeUP.jsx";
import Features from "./pages/Features.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Grades from "./pages/Grades.jsx";
import Exams from "./pages/Exams.jsx";
import Attendance from "./pages/Attendance.jsx";
import Assignments from "./pages/Assignments.jsx";
import Profile from "./pages/Profile.jsx";
import Calendar from "./pages/Calendar.jsx";
import Settings from "./pages/Settings.jsx";
import Timer from "./pages/Timer.jsx";
import StudyMaterials from "./pages/StudyMaterials.jsx";
import Scholarships from "./pages/Scholarships.jsx";
import ProfessorDashboard from "./pages/ProfessorDashboard.jsx";
import ProfessorClasses from "./pages/ProfessorClasses.jsx";
import ProfessorStudents from "./pages/ProfessorStudents.jsx";
import ProfessorAssignments from "./pages/ProfessorAssignments.jsx";
import ProfessorGrades from "./pages/ProfessorGrades.jsx";
import ProfessorAttendance from "./pages/ProfessorAttendance.jsx";
import ProfessorCalendar from "./pages/ProfessorCalendar.jsx";
import ProfessorAnnouncements from "./pages/ProfessorAnnouncements.jsx";
import ProfessorProfile from "./pages/ProfessorProfile.jsx";
import ProfessorSettings from "./pages/ProfessorSettings.jsx";

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/who-we-are" element={<WhoWeAre />} />
        <Route path="/about/our-mission" element={<OurMission />} />
        <Route path="/about/our-vision" element={<OurVision />} />
        <Route path="/about/why-gradeup" element={<WhyGradeUP />} />
        <Route path="/features" element={<Features />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/grades" element={<Grades />} />
      <Route path="/exams" element={<Exams />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/assignments" element={<Assignments />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/timer" element={<Timer />} />
      <Route path="/study-materials" element={<StudyMaterials />} />
      <Route path="/scholarships" element={<Scholarships />} />

      <Route path="/professor/dashboard" element={<ProfessorDashboard />} />
      <Route path="/professor/classes" element={<ProfessorClasses />} />
      <Route path="/professor/students" element={<ProfessorStudents />} />
      <Route path="/professor/assignments" element={<ProfessorAssignments />} />
      <Route path="/professor/grades" element={<ProfessorGrades />} />
      <Route path="/professor/attendance" element={<ProfessorAttendance />} />
      <Route path="/professor/calendar" element={<ProfessorCalendar />} />
      <Route path="/professor/announcements" element={<ProfessorAnnouncements />} />
      <Route path="/professor/profile" element={<ProfessorProfile />} />
      <Route path="/professor/settings" element={<ProfessorSettings />} />
    </Routes>
  );
}

export default App;