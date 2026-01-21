import React from "react";
import { motion } from "framer-motion";

import blog from "../assets/blog.png";
import bms from "../assets/ecommerce.png";
import gallery from "../assets/gallery.png";

const Projects = () => {
  return (
    <section id="projects" className="projects">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Projects
      </motion.h2>

      <div className="project-grid">

        <motion.div
          className="project-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="project-image"
            style={{ backgroundImage: `url(${blog})` }}
          >
            <div className="project-overlay">
              <h3>Django Blog Application</h3>
              <p><b>Technologies:</b> Python, Django, HTML, CSS</p>
              <p>
                Developed a blog web application using Django with full CRUD operations and user authentication.
              </p>
              <a href="https://github.com/swetha-963/blog_app" target="_blank">
                GitHub Link
              </a>
            </div>
          </div>
        </motion.div>


        <motion.div
          className="project-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="project-image"
            style={{ backgroundImage: `url(${bms})` }}
          >
            <div className="project-overlay">
              <h3>BookMyShow Clone</h3>
              <p><b>Technologies:</b> Python, Django, HTML, CSS, Bootstrap</p>
              <p>
                Built a movie ticket booking platform with authentication and responsive design.
              </p>

              <a href="https://github.com/swetha-963/BMS-clone" target="_blank">
                GitHub
              </a>
              <br />
              <a href="https://swetha456.pythonanywhere.com/" target="_blank">
                Live Demo
              </a>
            </div>
          </div>
        </motion.div>


        <motion.div
          className="project-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="project-image"
            style={{ backgroundImage: `url(${gallery})` }}
          >
            <div className="project-overlay">
              <h3>Gallery Vault</h3>
              <p><b>Technologies:</b> Python, Django, HTML, CSS</p>
              <p>
                Secure gallery application to upload and manage photos with user authentication.
              </p>
              <a href="https://github.com/swetha-963/Gallery_Vault" target="_blank">
                GitHub Link
              </a>
            </div>
          </div>
        </motion.div>

      </div>

    </section>
  );
};

export default Projects;
