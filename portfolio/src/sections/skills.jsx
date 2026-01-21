import React from "react";
import { motion } from "framer-motion";

// Import React Icons
import { FaPython, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaBootstrap, FaReact } from "react-icons/fa";
import { SiDjango, SiFlask, SiMysql, SiMongodb, SiTailwindcss, SiPostman, SiJavascript } from "react-icons/si";
import { MdDesignServices } from "react-icons/md";

const Skills = () => {
 const skills = [
  { name: "Python", level: "90%", icon: <FaPython /> },
  { name: "Django", level: "85%", icon: <SiDjango /> },
  { name: "Flask", level: "80%", icon: <SiFlask /> },
  { name: "JavaScript", level: "85%", icon: <SiJavascript /> },
  { name: "React.js", level: "80%", icon: <FaReact /> },
  { name: "HTML", level: "90%", icon: <FaHtml5 /> },
  { name: "CSS", level: "88%", icon: <FaCss3Alt /> },

  // THESE THREE ARE NOW EXACTLY SAME FORMAT AS OTHERS
  { name: "Bootstrap", level: "85%", icon: <FaBootstrap /> },
  { name: "Tailwind CSS", level: "80%", icon: <SiTailwindcss /> },
  { name: "REST API", level: "85%", icon: <SiPostman /> },

  { name: "MySQL", level: "80%", icon: <SiMysql /> },
  { name: "MongoDB", level: "75%", icon: <SiMongodb /> },
  { name: "UI/UX Design", level: "78%", icon: <MdDesignServices /> },
  { name: "Git & GitHub", level: "85%", icon: <FaGitAlt /> },
];


  return (
    <section id="skills" className="about">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Skills
      </motion.h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-box"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="skill-title">
              <span className="skill-icon">{skill.icon}</span>
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}</span>
            </div>

            <div className="progress-bar">
              <motion.div
                className="progress"
                style={{ width: skill.level }}
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                transition={{ duration: 1 }}
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
