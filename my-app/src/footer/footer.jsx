import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import ROUTES from "../navbar/routes";

import "./footer.css";

const Footer = () => {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      {/* ================= BACKGROUND ================= */}

      <div className="footer-grid"></div>

      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>


      {/* ================= MAIN ================= */}

      <div className="footer-container">


        {/* ================= TOP CTA ================= */}

        <div className="footer-cta">

          <div>

            <span className="footer-label">
              HAVE A PROJECT IN MIND?
            </span>

            <h2>
              Let's build something
              <span> great.</span>
            </h2>

          </div>


          <Link
            to={ROUTES.Contact.path}
            className="footer-contact-btn"
          >
            Start a Conversation
            <span>↗</span>
          </Link>

        </div>


        {/* ================= DIVIDER ================= */}

        <div className="footer-divider"></div>


        {/* ================= CONTENT ================= */}

        <div className="footer-content">


          {/* ================= BRAND ================= */}

          <div className="footer-brand">

            <Link
              to={ROUTES.Home.path}
              className="footer-logo"
            >
              SHANELHAI
              <span>SAIFI</span>
            </Link>

            <p>
              Full Stack Developer building modern,
              scalable and interactive web applications
              using the MERN stack.
            </p>


            {/* Availability */}

            <div className="footer-availability">

              <span></span>

              Available for work

            </div>

          </div>


          {/* ================= NAVIGATION ================= */}

          <div className="footer-column">

            <h3>
              NAVIGATION
            </h3>

            <Link to={ROUTES.Home.path}>
              Home
            </Link>

            <Link to={ROUTES.About.path}>
              About
            </Link>

            <Link to={ROUTES.Project.path}>
              Projects
            </Link>

            <Link to={ROUTES.Contact.path}>
              Contact
            </Link>

          </div>


          {/* ================= STACK ================= */}

          <div className="footer-column">

            <h3>
              TECHNOLOGY
            </h3>

            <span>React.js</span>
            <span>JavaScript</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>

          </div>


          {/* ================= CONNECT ================= */}

          <div className="footer-column">

            <h3>
              CONNECT
            </h3>

            <a
              href="mailto:shanelhai7@gmail.com"
            >
              <FaEnvelope />
              Email
            </a>

            <a
              href="https://github.com/Shanelhai"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/shanelhai"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
              LinkedIn
            </a>

          </div>

        </div>


        {/* ================= BOTTOM ================= */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Shanelhai Saifi.
            All rights reserved.
          </p>

          <div className="footer-stack">

            <span></span>

            Built with React.js

          </div>


          <button
            className="back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;