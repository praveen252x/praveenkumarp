import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Projects from "./components/Projects.jsx";
import Activities from "./components/Activities.jsx";
import Certifications from "./components/Certifications.jsx";
import Services from "./components/Services.jsx";
import Vision from "./components/Vision.jsx";
import Resume from "./components/Resume.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen page-shell">
      <Navbar />
      <main className="page-content">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Activities />
        <Certifications />
        <Services />
        <Vision />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
