import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import WhoWeAre from "./pages/WhoWeAre.jsx";
import OurMission from "./pages/OurMission.jsx";
import OurVision from "./pages/OurVision.jsx";
import WhyGradeUP from "./pages/WhyGradeUP.jsx";
import Features from "./pages/Features.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/who-we-are" element={<WhoWeAre />} />
        <Route path="/about/our-mission" element={<OurMission />} />
        <Route path="/about/our-vision" element={<OurVision />} />
        <Route path="/about/why-gradeup" element={<WhyGradeUP />} />
        <Route path="/features" element={<Features />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;