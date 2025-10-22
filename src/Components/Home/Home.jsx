import React from "react";
import myphoto from "../../assets/1.jpg";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import "./Home.css";

function Home() {
  return (
    <section id="home" className="home-section">
      {/* Minimal Background */}
      <div className="background-design"></div>

      <div className="home-container">
        {/* Text Section */}
        <div className="home-text">
          <h1>
            Hi,<br />
            I'm Abhinav Kumar
          </h1>
          <p>Frontend Developer</p>

          {/* Social Icons */}
          <div className="home-socials">
            <a href="https://github.com/Abhinavkumar2604" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/abhinav2604/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://instagram.com/abhinav._.04" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>

          {/* Download CV Button */}
          <a
            href="/Abhinav_Kumar_CV.pdf"
            download
            className="download-cv-btn"
          >
            Download CV
          </a>
        </div>

        {/* Image Section */}
        <div className="home-image-container">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <img src={myphoto} alt="Abhinav Kumar" />
              </div>
              <div className="flip-card-back">
                <p>Let's Build Something Amazing Together!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
