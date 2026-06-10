import React, { useEffect } from "react";

import Navbar from "./components/layout/navbar.jsx";
import Hero from "./sections/hero.jsx";
import About from "./sections/about.jsx";
import Projects from "./sections/projects.jsx";
import Contact from "./sections/contact.jsx";
import Footer from "./components/layout/footer.jsx";

import "./App.css";
import BackgroundEffects from "./components/layout/BackgroundEffects";
import LiquidEther from "./components/layout/LiquidEther.jsx";
import SplashCursor from "./components/layout/SplashCursor.jsx";


function App() {

  useEffect(() => {

    // Create custom cursor elements
    const cursor = document.createElement("div");
    const trail = document.createElement("div");

    cursor.className = "cursor";
    trail.className = "cursor-trail";

    document.body.appendChild(cursor);
    document.body.appendChild(trail);

    const moveCursor = (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";

      trail.style.left = e.clientX - 70 + "px";
      trail.style.top = e.clientY - 70 + "px";
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);

      if (document.body.contains(cursor)) {
        document.body.removeChild(cursor);
      }

      if (document.body.contains(trail)) {
        document.body.removeChild(trail);
      }
    };

  }, []);

  return (
    <div className="app-container">
      {window.innerWidth > 768 && <SplashCursor />}
      <BackgroundEffects/>
      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
