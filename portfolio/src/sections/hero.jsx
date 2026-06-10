import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import resume from "../assets/SWETHA BIJU cv.pdf";


const Hero = () => {

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (window.innerWidth - e.pageX * 2) / 100;
      const y = (window.innerHeight - e.pageY * 2) / 100;

      const card = document.getElementById("parallax-card");

      if (card) {
        card.style.transform = `translateX(${x}px) translateY(${y}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="hero" id="hero">

      <motion.div
        id="parallax-card"
        className="hero-centered"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <h1>
          Hello, I'm <span className="highlight">Swetha Biju</span>
        </h1>

        <h2 style={{ color: "#5eead4" }}>
          <Typewriter
            words={[
              "Python Developer",
              "Full Stack Developer",
              "Django Developer",
              "Web Developer"
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={40}
            delaySpeed={1000}
          />
        </h2>

        <p>
          Motivated developer with hands-on experience in building web applications using Python, Django, Flask and REST APIs. Passionate about creating scalable and user-friendly solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">View Projects</a>
          <a href="#contact" className="secondary-btn">Contact Me</a>

          <a
            href={resume}
            download="SWETHA BIJU CV.pdf"
            className="resume-btn"
          >
            Download Resume
          </a>
        </div>

      </motion.div>

    </section>
  );
};

export default Hero;
