import { Helmet } from "react-helmet-async";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Certifications from "./components/sections/Certifications";
import Achievements from "./components/sections/Achievements";
import EducationSection from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import { personalInfo } from "./data/portfolio";

export default function App() {
  return (
    <>
      <Helmet>
        <title>{personalInfo.name} | {personalInfo.title}</title>
        <meta name="description" content={personalInfo.intro} />
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <EducationSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
