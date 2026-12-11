import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import { Contact, Experience, Projects, Skills } from "./components/sections/PortfolioSections";

const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  </>
);

export default App;
