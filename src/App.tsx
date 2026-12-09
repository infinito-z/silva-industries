import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import StickyCta from "./components/StickyCta";
import PendingBanner from "./components/PendingBanner";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Services />
        <Process />
        <Projects />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
      <PendingBanner />
    </>
  );
}
