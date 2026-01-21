import React from "react";
import { motion } from "framer-motion";
import profilePic from "../assets/profile.jpg";

const Home = () => {
  return (
    <section id="home" className="home-section">
      <motion.div 
        className="home-content"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <img src={profilePic} alt="Swetha Biju" className="profile-pic"/>
        <h1>Hi, I'm Swetha Biju</h1>
        <p>
          A passionate professional specializing in Web Development, UI/UX Design, and App Development.
        </p>
        <a href="#portfolio" className="btn">View My Work</a>
      </motion.div>
    </section>
  );
};

export default Home;
