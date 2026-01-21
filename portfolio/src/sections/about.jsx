import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

import {
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt
} from "react-icons/fa";

import {
  SiDjango,
  SiFlask,
  SiJavascript,
  SiMysql,
  SiMongodb
} from "react-icons/si";


import { FaBootstrap } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { SiPostman } from "react-icons/si";


const About = () => {
  return (
    <section id="about" className="about">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        About Me
      </motion.h2>

      <div className="about-container">

        <motion.div
          className="about-image"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img src={profile} alt="profile" />
        </motion.div>

        <div className="about-text">
          <p>
            “ I am a passionate Python Full Stack Developer with strong knowledge in both frontend and backend development. I enjoy building dynamic, responsive and user-friendly web applications using modern technologies. ”
          </p>
        </div>

      </div>

      <h4 className="skills-heading">My Skills</h4>

      <div className="skill-grid">

        {[
          { name: "Python", icon: <FaPython className="icon python" />, level: "90%" },
          { name: "Django", icon: <SiDjango className="icon django" />, level: "85%" },
          { name: "Flask", icon: <SiFlask className="icon flask" />, level: "80%" },
          { name: "React.js", icon: <FaReact className="icon react" />, level: "80%" },
          { name: "HTML", icon: <FaHtml5 className="icon html" />, level: "95%" },
          { name: "CSS", icon: <FaCss3Alt className="icon css" />, level: "90%" },
          { name: "JavaScript", icon: <SiJavascript className="icon js" />, level: "85%" },
          { name: "MySQL", icon: <SiMysql className="icon mysql" />, level: "80%" },
          // { name: "Bootstrap", icon: <FaBootstrap /> },
          // { name: "Tailwind CSS", icon: <SiTailwindcss /> },
          // { name: "REST API", icon: <SiPostman /> },
          { name: "MongoDB", icon: <SiMongodb className="icon mongo" />, level: "75%" },
          { name: "Git & GitHub", icon: <FaGitAlt className="icon git" />, level: "85%" }
        ].map((skill, index) => (

          <motion.div
            key={index}
            className="skill-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >

            <div className="skill-header">
              {skill.icon}
              <h4>{skill.name}</h4>
            </div>

            <div className="progress-bar">
              <motion.div
                className="progress"
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                transition={{ duration: 1.2 }}
              ></motion.div>
            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
};

export default About;














