import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "User Management",
      tech: "ReactJS, JavaScript (ES6+), HTML, CSS, Bootstrap, Dummy JSON API",
      description:
        "Dynamic user profiles with detailed info and posts rendered by userId. Homepage user listing with easy navigation and post rendering. Responsive UI built with Bootstrap and custom CSS. Search and filtering for seamless content discovery. Chat simulation to replicate interactive social experiences.",
      link: "https://user-management-abhinav.vercel.app/",
    },
    {
      title: "Portfolio",
      tech: "HTML5, CSS3, JavaScript",
      description:
        "Personal portfolio programmed using HTML, CSS and JavaScript. Engineered a dynamic personal portfolio to showcase projects, highlight technical skills, and enhance professional online presence.",
      link: "#",
    },
    {
      title: "ECG Signal Processing Using IoT",
      tech: "IoT, ESP-32, Arduino, LSTM Network",
      description:
        "ECG signal analysis using IoT Technology with sensors, ESP-32, and Arduino. LSTM network classifies signals into normal and abnormal categories. Real-time monitoring and accurate differentiation of cardiac patterns.",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">Projects</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p className="tech-stack"><strong>Tech Stack:</strong> {project.tech}</p>
            <p>{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
