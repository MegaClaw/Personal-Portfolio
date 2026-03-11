import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Navbar   from "./components/Navbar";
import Footer   from "./components/Footer";
import Home     from "./pages/Home";
import About    from "./pages/About";
import Projects from "./pages/Projects";
import Skills   from "./pages/Skills";
import Contact  from "./pages/Contact";
import Resume   from "./pages/Resume";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills"   element={<Skills />} />
          <Route path="/contact"  element={<Contact />} />
          <Route path="/resume"   element={<Resume />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
