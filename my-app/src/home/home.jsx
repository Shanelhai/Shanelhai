import React from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiExpress,
} from "react-icons/si";
import { useNavigate } from "react-router-dom";
import ROUTES from "../navbar/routes";
import video from "../assets/video.mp4";
import "./home.css";
import Footer from "../footer/footer";
import SEO from "../seo/seo";

const Home = () => {
  const navigate = useNavigate();

  return (
   <>
    <SEO
        title="Shanelhai Saifi | Full Stack Developer | MERN Stack"
        description="Shanelhai Saifi is a Full Stack Developer specializing in React.js, Node.js, Express.js, MongoDB and modern MERN stack web applications."
        path="/"
      />
    <section className="developer-home">

      {/* =========================
          BACKGROUND
      ========================= */}

      <div className="background-grid"></div>

      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>


      {/* =========================
          FLOATING TECHNOLOGY ICONS
      ========================= */}

      {/* React */}
      <div className="tech-icon react-icon">
        <FaReact />
        <span>React</span>
      </div>

      {/* HTML */}
      <div className="tech-icon html-icon">
        <FaHtml5 />
        <span>HTML</span>
      </div>

      {/* CSS */}
      <div className="tech-icon css-icon">
        <FaCss3Alt />
        <span>CSS</span>
      </div>

      {/* JavaScript */}
      <div className="tech-icon js-icon">
        <SiJavascript />
        <span>JavaScript</span>
      </div>

      {/* Node.js */}
      <div className="tech-icon node-icon">
        <FaNodeJs />
        <span>Node.js</span>
      </div>

      {/* Express.js */}
      <div className="tech-icon express-icon">
        <SiExpress />
        <span>Express.js</span>
      </div>

      {/* MongoDB */}
      <div className="tech-icon mongo-icon">
        <SiMongodb />
        <span>MongoDB</span>
      </div>


      {/* =========================
          MAIN CONTAINER
      ========================= */}

      <div className="home-container">


        {/* =========================
            LEFT SIDE
        ========================= */}

        <div className="home-left">

          {/* Availability */}
          <div className="availability">
            <span></span>
            Available for work
          </div>


          {/* Hello */}
          <p className="small-heading">
            HELLO, I'M
          </p>


          {/* Name */}
          <h1>
            Shanelhai
            <br />
            <span>Saifi</span>
          </h1>


          {/* Role */}
          <div className="role">
            <span className="line"></span>
            Full Stack Developer
          </div>


          {/* Description */}
          <p className="description">
            I build modern, scalable and interactive
            web applications using modern web
            technologies and the MERN stack.
            Turning ideas into clean and powerful
            digital experiences.
          </p>


          {/* Buttons */}
          <div className="buttons">

            <button className="projects-btn"  onClick={() => navigate(ROUTES.Project.path)}>
              Explore Projects
              <span>↗</span>
            </button>

            <button className="contact-btn" onClick={() => navigate(ROUTES.Contact.path)}>
              Contact Me
            </button>

          </div>


          {/* =========================
              STATS
          ========================= */}

          <div className="stats">

            {/* Projects */}
            <div className="stat">
              <h3>8+</h3>
              <p>Projects</p>
            </div>


            {/* Experience */}
            <div className="stat">
              <h3>1+</h3>
              <p>Year Experience</p>
            </div>


            {/* Stack */}
            <div className="stat">
              <h3>MERN</h3>
              <p>Stack</p>
            </div>

          </div>

        </div>


        {/* =========================
            RIGHT SIDE
        ========================= */}

        <div className="home-right">

          {/* Video */}
          <div className="video-container">

            <div className="video-glow"></div>

            <div className="video-frame">

              <video
                src={video}
                autoPlay
                muted
                loop
                playsInline
              />

              <div className="video-overlay"></div>


              {/* Video Header */}
              <div className="video-top">

                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="video-title">
                  developer.mp4
                </div>

              </div>


              {/* Coding Status */}
              <div className="code-status">

                <span className="live-dot"></span>

                Coding Mode

              </div>

            </div>

          </div>


          {/* =========================
              CODE CARD
          ========================= */}

          <div className="code-card">

            <div className="terminal-header">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p>
              <span className="purple">
                const
              </span>{" "}
              developer =
            </p>

            <p className="object-code">
              {"{"}
            </p>

            <p>
              &nbsp;&nbsp;stack:
              <span className="green">
                "MERN"
              </span>
            </p>

            <p>
              &nbsp;&nbsp;projects:
              <span className="yellow">
                "8+"
              </span>
            </p>

            <p>
              &nbsp;&nbsp;experience:
              <span className="blue">
                "1+ Year"
              </span>
            </p>

            <p>
              &nbsp;&nbsp;status:
              <span className="green">
                "Available"
              </span>
            </p>

            <p>
              {"}"}
            </p>

          </div>

        </div>

      </div>

    </section>
    <Footer/>
   </>
  );
};

export default Home;