import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import Projects from "../components/Projects.jsx";
import Experience from "../components/Experience.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";

/* ═══ Home page — single-page portfolio ka poora layout ═════════
   Sections ka order: Hero → About → Skills → Projects →
   Experience → Contact. Navbar/Footer alag hain.                  */

export default function Home({ theme, toggle }) {
  return (
    <>
      <Navbar theme={theme} toggle={toggle} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
