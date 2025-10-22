import React from "react";
import "./Skills.css";

// Importing icons from react-icons
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGithub } from "react-icons/fa";
import { SiMysql, SiMongodb } from "react-icons/si";
import { VscVscode } from "react-icons/vsc"; // ✅ Correct VS Code icon

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title ">Tech</h2>

      {/* Moving Skills Container */}
      <div className="skills-slider">
        <div className="skills-track">
          <FaHtml5 className="skill-icon html" />
          <FaCss3Alt className="skill-icon css" />
          <FaJs className="skill-icon js" />
          <FaReact className="skill-icon react" />
          <FaPython className="skill-icon python" />
          <SiMysql className="skill-icon mysql" />
          <SiMongodb className="skill-icon mongo" />
          <FaGithub className="skill-icon github" />
          <VscVscode className="skill-icon vscode" />

          {/* Duplicate for infinite scroll effect */}
          <FaHtml5 className="skill-icon html" />
          <FaCss3Alt className="skill-icon css" />
          <FaJs className="skill-icon js" />
          <FaReact className="skill-icon react" />
          <FaPython className="skill-icon python" />
          <SiMysql className="skill-icon mysql" />
          <SiMongodb className="skill-icon mongo" />
          <FaGithub className="skill-icon github" />
          <VscVscode className="skill-icon vscode" />
        </div>
      </div>
    </section>
  );
}

export default Skills;
