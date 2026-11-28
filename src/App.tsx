
import About from "./components/About";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import Skill from "./components/Skill";

function App() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] transition-colors duration-300">
      <Navbar />
      <Home/>
      <About/>
      <Skill/>
      <Project/>
      <Achievements/>
      <Contact/>
      <Footer/>
    </main>
  );
}

export default App;
