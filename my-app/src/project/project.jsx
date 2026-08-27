import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import ProjectData from "./projectdata";
import "./project.css";
import Footer from "../footer/footer";
import SEO from "../seo/seo";

const Project = () => {
  return (
   <>
    <SEO
        title="Projects | Shanelhai Saifi | MERN Stack Developer"
        description="Explore Shanelhai Saifi's full-stack projects built using React.js, Node.js, Express.js, MongoDB, REST APIs and modern web technologies."
        path="/project"
      />
    <section className="project-page">

      {/* ================= BACKGROUND ================= */}

      <div className="project-grid"></div>

      <div className="project-glow project-glow-one"></div>
      <div className="project-glow project-glow-two"></div>


      {/* ================= MAIN CONTAINER ================= */}

      <div className="project-container">


        {/* ================= HEADER ================= */}

        <div className="project-heading">

          <div className="project-label">
            <span></span>
            MY WORK
          </div>

          <h1>
            Featured
            <br />
            <span>Projects.</span>
          </h1>

          <p>
            A collection of web applications and full-stack
            projects built using modern technologies,
            clean architecture, and responsive design.
          </p>

        </div>


        {/* ================= STATS ================= */}

        <div className="project-stats">

          <div className="project-stat">
            <strong>06</strong>
            <span>Projects</span>
          </div>

          <div className="project-stat">
            <strong>MERN</strong>
            <span>Primary Stack</span>
          </div>

          <div className="project-stat">
            <strong>20+</strong>
            <span>REST APIs</span>
          </div>

          <div className="project-stat">
            <strong>100%</strong>
            <span>Responsive</span>
          </div>

        </div>


        {/* ================= PROJECT GRID ================= */}

        <div className="projects-list">

          {ProjectData.map((project, index) => (

            <article
              className="project-item"
              key={project.id}
            >

              {/* IMAGE */}

              <div className="project-image-wrapper">

                <div className="project-number">
                  0{index + 1}
                </div>

                <img
                  src={project.image}
                  alt={project.name}
                  className="project-image"
                />

                <div className="image-overlay"></div>

                <a
                  href={project.btn}
                  target="_blank"
                  rel="noreferrer"
                  className="image-link"
                >
                  <FaExternalLinkAlt />
                </a>

              </div>


              {/* CONTENT */}

              <div className="project-content">

                <div className="project-top">

                  <span className="project-category">
                    PROJECT / 0{index + 1}
                  </span>

                  <span className="project-status">
                    <i></i>
                    COMPLETED
                  </span>

                </div>


                <h2>
                  {project.name}
                </h2>


                <div className="technology">

                  <span className="tech-label">
                    TECH STACK
                  </span>

                  <span className="tech-value">
                    {project.Language}
                  </span>

                </div>


                <p className="project-description">
                  {project.description}
                </p>


                {/* BUTTON */}

                <div className="project-actions">

                  <a
                    href={project.btn}
                    target="_blank"
                    rel="noreferrer"
                    className="project-view-btn"
                  >
                    View Project
                    <FaExternalLinkAlt />
                  </a>

                </div>

              </div>

            </article>

          ))}

        </div>


        {/* ================= BOTTOM ================= */}

        <div className="project-bottom">

          <div className="bottom-line"></div>

          <p>
            MORE PROJECTS COMING SOON
          </p>

          <div className="bottom-line"></div>

        </div>

      </div>

    </section>
    <Footer/>
   </>
  );
};

export default Project;