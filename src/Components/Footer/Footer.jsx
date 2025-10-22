import React from "react";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Abhinav Kumar. All Rights Reserved.</p>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/abhinav2604/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com/Abhinavkumar2604" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="https://www.instagram.com/abhinav._.04" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
