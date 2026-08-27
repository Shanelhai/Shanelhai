import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiBootstrap,
  SiVite,
  SiSass,
  SiPostman,
} from "react-icons/si";

import "./about.css";
import Footer from "../footer/footer";
import SEO from "../seo/seo";

const About = () => {
  return (
   <>
     <SEO
        title="About Shanelhai Saifi | Full Stack Developer"
        description="Learn about Shanelhai Saifi, a Full Stack Developer specializing in React.js, Node.js, Express.js, MongoDB, REST APIs and MERN stack development."
        path="/about"
      />
    <section className="about-page">

      {/* Background */}
      <div className="about-grid"></div>
      <div className="about-glow about-glow-one"></div>
      <div className="about-glow about-glow-two"></div>

      <div className="about-container">

        {/* ================= HERO ================= */}

        <div className="about-hero">

          <div className="about-hero-left">

            <div className="about-badge">
              <span></span>
              ABOUT ME
            </div>

            <p className="about-small-title">
              FULL STACK DEVELOPER
            </p>

            <h1>
              Shanelhai
              <br />
              <span>Saifi</span>
            </h1>

            <p className="about-summary">
              Performance-driven Full Stack Developer with
              1+ years of experience engineering scalable
              e-commerce platforms and high-performance web
              applications using the MERN stack.
            </p>

            <div className="about-tags">
              <span>MERN Stack</span>
              <span>React.js</span>
              <span>Node.js</span>
              <span>MongoDB</span>
              <span>REST API</span>
            </div>

          </div>


          {/* CODE CARD */}

          <div className="about-code-card">

            <div className="code-header">

              <div className="code-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>
                developer.js
              </span>

              <b>
                ● ONLINE
              </b>

            </div>

            <div className="code-body">

              <p>
                <span className="purple">const</span>{" "}
                developer =
              </p>

              <p>{"{"}</p>

              <p>
                &nbsp;&nbsp;name:{" "}
                <span className="green">
                  "Shanelhai Saifi"
                </span>
              </p>

              <p>
                &nbsp;&nbsp;role:{" "}
                <span className="blue">
                  "Full Stack Developer"
                </span>
              </p>

              <p>
                &nbsp;&nbsp;experience:{" "}
                <span className="yellow">
                  "1+ Years"
                </span>
              </p>

              <p>
                &nbsp;&nbsp;stack:{" "}
                <span className="green">
                  "MERN"
                </span>
              </p>

              <p>
                &nbsp;&nbsp;available:{" "}
                <span className="green">
                  true
                </span>
              </p>

              <p>{"}"}</p>

            </div>

          </div>

        </div>


        {/* ================= CONTACT ================= */}

        <div className="about-section-title">

          <span>01</span>

          <div>
            <small>CONTACT</small>
            <h2>Let's Connect</h2>
          </div>

        </div>


        <div className="contact-grid">

          <a
            href="tel:8449983380"
            className="contact-card"
          >
            <FaPhone />

            <div>
              <small>PHONE</small>
              <p>8449983380</p>
            </div>
          </a>


          <a
            href="mailto:shanelhai7@gmail.com"
            className="contact-card"
          >
            <FaEnvelope />

            <div>
              <small>EMAIL</small>
              <p>shanelhai7@gmail.com</p>
            </div>
          </a>


          <a
            href="https://github.com/Shanelhai"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <FaGithub />

            <div>
              <small>GITHUB</small>
              <p>Shanelhai</p>
            </div>
          </a>


          <a
            href="https://www.linkedin.com/in/shanelhai"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <FaLinkedin />

            <div>
              <small>LINKEDIN</small>
              <p>shanelhai</p>
            </div>
          </a>

        </div>


        {/* ================= SUMMARY ================= */}

        <div className="about-section-title">

          <span>02</span>

          <div>
            <small>PROFILE</small>
            <h2>Professional Summary</h2>
          </div>

        </div>


        <div className="summary-card">

          <h3>
            Full Stack <span>Developer</span>
          </h3>

          <p>
            Performance-driven Full Stack Developer with
            1+ years of experience engineering scalable
            e-commerce platforms and high-performance web
            applications using the MERN stack
            (MongoDB, Express.js, React.js, Node.js).
          </p>

          <p>
            Specialized in designing modular RESTful APIs,
            implementing secure JWT/Bcrypt authentication,
            and building responsive user interfaces.
          </p>

          <p>
            Demonstrated expertise in Model-View-Controller
            (MVC) patterns, Role-Based Access Control (RBAC),
            and optimizing web application efficiency.
          </p>

        </div>


        {/* ================= SKILLS ================= */}

        <div className="about-section-title">

          <span>03</span>

          <div>
            <small>EXPERTISE</small>
            <h2>Technical Skills</h2>
          </div>

        </div>


        <div className="skills-grid">

          <div className="skill-card">

            <h3>Frontend</h3>

            <div className="skill-list">

              <span><FaReact /> React.js</span>
              <span><SiJavascript /> JavaScript</span>
              <span><FaHtml5 /> HTML5</span>
              <span><FaCss3Alt /> CSS3</span>
              <span><SiBootstrap /> Bootstrap</span>
              <span><SiVite /> Vite</span>
              <span><SiTailwindcss /> Tailwind CSS</span>
              <span><SiSass /> SCSS</span>

            </div>

          </div>


          <div className="skill-card">

            <h3>Backend</h3>

            <div className="skill-list">

              <span><FaNodeJs /> Node.js</span>
              <span><SiExpress /> Express.js</span>
              <span>RESTful APIs</span>
              <span>MVC Architecture</span>
              <span>OOP</span>

            </div>

          </div>


          <div className="skill-card">

            <h3>Database & Security</h3>

            <div className="skill-list">

              <span><SiMongodb /> MongoDB</span>
              <span><SiMongodb /> Mongoose</span>
              <span>JWT Authentication</span>
              <span>Bcrypt</span>
              <span>RBAC</span>

            </div>

          </div>


          <div className="skill-card">

            <h3>Tools & DevOps</h3>

            <div className="skill-list">

              <span><FaGitAlt /> Git</span>
              <span><FaGithub /> GitHub</span>
              <span><SiPostman /> Postman</span>
              <span>Axios</span>
              <span>Vercel</span>
              <span>Render</span>

            </div>

          </div>

        </div>


        {/* ================= EXPERIENCE ================= */}

        <div className="about-section-title">

          <span>04</span>

          <div>
            <small>CAREER</small>
            <h2>Experience</h2>
          </div>

        </div>


        <div className="experience-card">

          <div className="experience-header">

            <div>

              <span>FREELANCE</span>

              <h3>
                Full Stack Developer
              </h3>

              <h4>
                uRise Ventures
              </h4>

            </div>

            <p>
              July 2025 — July 2026
            </p>

          </div>


          <div className="experience-list">

            <div>
              <b>01</b>

              <p>
                Architected and deployed 20+ secure RESTful
                APIs using Node.js, Express.js, and MongoDB,
                improving data retrieval efficiency.
              </p>
            </div>

            <div>
              <b>02</b>

              <p>
                Engineered a secure authentication gateway
                using JWT tokens and Bcrypt password hashing.
              </p>
            </div>

            <div>
              <b>03</b>

              <p>
                Designed 4 core modules including Users,
                Products, Carts, and Orders using MVC.
              </p>
            </div>

            <div>
              <b>04</b>

              <p>
                Collaborated with 3 frontend developers and
                reduced frontend data loading time by 25%.
              </p>
            </div>

          </div>

        </div>


        {/* ================= PROJECTS ================= */}

        <div className="about-section-title">

          <span>05</span>

          <div>
            <small>WORK</small>
            <h2>Featured Projects</h2>
          </div>

        </div>


        <div className="projects-grid">

          <div className="project-card">

            <span>01</span>

            <h3>ApnaMovies</h3>

            <small>
              Movie Exploration Application
            </small>

            <p>
              Integrated TMDB API to fetch and render
              real-time data for over 10,000+ movies.
            </p>

            <strong>
              React.js · Node.js · Express.js · Tailwind CSS
            </strong>

            <a
              href="https://apne-movies.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              View Project ↗
            </a>

          </div>


          <div className="project-card">

            <span>02</span>

            <h3>Recipe Sharing</h3>

            <small>
              Full Stack Web Application
            </small>

            <p>
              Built a platform where users can create,
              browse and manage personal recipes.
            </p>

            <strong>
              React.js · Node.js · MongoDB · JWT · Axios
            </strong>

            <a
              href="https://shaan-recipe.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              View Project ↗
            </a>

          </div>


          <div className="project-card">

            <span>03</span>

            <h3>Flavor Aura</h3>

            <small>
              Restaurant Web Application
            </small>

            <p>
              Modern restaurant application with food
              filters, ordering system and chef booking.
            </p>

            <strong>
              React.js · JavaScript · SCSS · Node.js
            </strong>

            <a
              href="https://github.com/Shanelhai/flavor-aura"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

          </div>


          <div className="project-card">

            <span>04</span>

            <h3>Aura Fitness Club</h3>

            <small>
              Fitness Web Application
            </small>

            <p>
              Fitness platform featuring schedules,
              membership tiers and trainer profiles.
            </p>

            <strong>
              React.js · JavaScript · HTML5 · CSS3
            </strong>

            <a
              href="https://github.com/Shanelhai/GYM"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

          </div>


          <div className="project-card">

            <span>05</span>

            <h3>University Portal</h3>

            <small>
              Full Stack College Management System
            </small>

            <p>
              Complete college management system with
              students, courses, academic data and secure
              CRUD operations.
            </p>

            <strong>
              React.js · Node.js · Express.js · MongoDB
            </strong>

            <a
              href="https://github.com/Shanelhai/University"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

          </div>

        </div>


        {/* ================= EDUCATION ================= */}

        <div className="about-section-title">

          <span>06</span>

          <div>
            <small>ACADEMIC</small>
            <h2>Education</h2>
          </div>

        </div>


        <div className="education-grid">

          <div className="education-card">

            <span>2025</span>

            <h3>
              Bachelor of Computer Applications
            </h3>

            <p>
              Uttaranchal University, Dehradun
            </p>

          </div>


          <div className="education-card">

            <span>2022</span>

            <h3>
              Intermediate — Class XII
            </h3>

            <p>
              National Institute of Open Schooling
              (NIOS)
            </p>

          </div>


          <div className="education-card">

            <span>2020</span>

            <h3>
              High School — Class X
            </h3>

            <p>
              National Institute of Open Schooling
              (NIOS)
            </p>

          </div>

        </div>


        {/* ================= LOCATION ================= */}

        <div className="location-card">

          <FaMapMarkerAlt />

          <div>
            <small>BASED IN</small>

            <h3>
              Haldwani, Nainital, Uttarakhand, India
            </h3>
          </div>

          <div className="available">
            <span></span>
            Available for work
          </div>

        </div>

      </div>

    </section>
    <Footer/>
   </>
  );
};

export default About;