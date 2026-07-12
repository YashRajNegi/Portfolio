import React from "react";
import { motion } from "framer-motion";

const Resume = ({ data }) => {
  if (data) {
    var skillmessage = data.skillmessage;
    var education = data.education.map(function (education, index) {
      return (
        <motion.div 
          key={`education-${index}`} 
          className="timeline-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
        >
          <div className="timeline-dot"></div>
          <h3>{education.school}</h3>
          <div className="info">
            <span className="badge">{education.degree}</span>
            <em className="date">{education.graduated}</em>
          </div>
          <p>{education.description}</p>
        </motion.div>
      );
    });
    var work = data.work.map(function (work, index) {
      return (
        <motion.div 
          key={work.company} 
          className="timeline-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
        >
          <div className="timeline-dot"></div>
          <h3>{work.company}</h3>
          <div className="info">
            <span className="badge">{work.title}</span>
            <em className="date">{work.years}</em>
          </div>
          <p>{work.description}</p>
        </motion.div>
      );
    });
    var skills = data.skills.map(function (skills) {
      var className = "bar-expand " + skills.name.toLowerCase();
      return (
        <li key={skills.name}>
          <motion.span 
            initial={{ width: "0%" }}
            whileInView={{ width: skills.level }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={className}
          ></motion.span>
          <em>{skills.name}</em>
        </li>
      );
    });
  }

  return (
    <section id="resume">
      <motion.div 
        className="row education"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className="three columns header-col">
          <h1>
            <span>Education</span>
          </h1>
        </div>

        <div className="nine columns main-col">
          <div className="row item">
            <div className="twelve columns timeline-container">{education}</div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="row work"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="three columns header-col">
          <h1>
            <span>Work</span>
          </h1>
        </div>

        <div className="nine columns main-col">
          <div className="timeline-container">{work}</div>
        </div>
      </motion.div>

      <motion.div 
        className="row skill"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="three columns header-col">
          <h1>
            <span>Skills</span>
          </h1>
        </div>

        <div className="nine columns main-col">
          <p>{skillmessage}</p>

          <div className="bars">
            <ul className="skills">{skills}</ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Resume;
