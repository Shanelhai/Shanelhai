import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import SEO from "../seo/seo";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

import "./contact.css";
import Footer from "../footer/footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const result = await emailjs.send(
        "service_u1a3rmt",
        "template_ia45pgb",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "CeFckXnqpF2aoKtNZ"
      );

      console.log("Result:", result);

      if (result.status === 200) {
        setSuccessMsg(
          "✅ Message sent successfully! I'll get back to you soon."
        );

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      }
    } catch (err) {
      console.log("Error:", err);

      setErrorMsg(
        `❌ ${
          err.text || "Failed to send message. Please try again."
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
   <>
    <SEO
        title="Contact Shanelhai Saifi | Full Stack Developer"
        description="Contact Shanelhai Saifi for full-stack web development, React.js, Node.js, MongoDB, MERN stack projects and freelance opportunities."
        path="/contact"
      />
    <section className="contact-page">

      {/* ================= BACKGROUND ================= */}

      <div className="contact-grid-bg"></div>

      <div className="contact-glow contact-glow-one"></div>
      <div className="contact-glow contact-glow-two"></div>


      {/* ================= CONTAINER ================= */}

      <div className="contact-container">


        {/* ================= HEADER ================= */}

        <div className="contact-heading">

          <div className="contact-label">
            <span></span>
            GET IN TOUCH
          </div>

          <h1>
            Let's
            <br />
            <span>Connect.</span>
          </h1>

          <p>
            Have a project in mind, a question, or just want
            to say hello? Send me a message and I'll get back
            to you as soon as possible.
          </p>

        </div>


        {/* ================= MAIN CONTENT ================= */}

        <div className="contact-layout">


          {/* ================= LEFT ================= */}

          <div className="contact-left">


            {/* CONTACT INFO */}

            <div className="contact-info-header">

              <span>01</span>

              <div>
                <small>CONTACT DETAILS</small>

                <h2>
                  Let's start a
                  <br />
                  conversation.
                </h2>
              </div>

            </div>


            {/* EMAIL */}

            <a
              href="mailto:shanelhai7@gmail.com"
              className="contact-info-card"
            >

              <div className="contact-icon">
                <FaEnvelope />
              </div>

              <div>
                <small>EMAIL</small>
                <h3>
                  shanelhai7@gmail.com
                </h3>
              </div>

              <span className="arrow">
                ↗
              </span>

            </a>


            {/* PHONE */}

            <a
              href="tel:8449983380"
              className="contact-info-card"
            >

              <div className="contact-icon">
                <FaPhone />
              </div>

              <div>
                <small>PHONE</small>
                <h3>
                  +91 8449983380
                </h3>
              </div>

              <span className="arrow">
                ↗
              </span>

            </a>


            {/* LOCATION */}

            <div className="contact-info-card">

              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <small>LOCATION</small>

                <h3>
                  Haldwani, Uttarakhand
                </h3>
              </div>

            </div>


            {/* SOCIAL */}

            <div className="social-section">

              <small>
                FIND ME ONLINE
              </small>

              <div className="social-links">

                <a
                  href="https://github.com/Shanelhai"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                  GitHub
                  <span>↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/shanelhai"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin />
                  LinkedIn
                  <span>↗</span>
                </a>

              </div>

            </div>


            {/* AVAILABILITY */}

            <div className="availability-card">

              <span className="availability-dot"></span>

              <div>
                <strong>
                  Available for work
                </strong>

                <p>
                  Currently open to new opportunities
                  and freelance projects.
                </p>
              </div>

            </div>

          </div>


          {/* ================= RIGHT FORM ================= */}

          <div className="contact-form-wrapper">

            <div className="form-header">

              <div>

                <span>02</span>

                <h2>
                  Send a message
                </h2>

              </div>

              <div className="form-status">
                <span></span>
                ONLINE
              </div>

            </div>


            <form
              onSubmit={handleSubmit}
              className="contact-form"
            >


              {/* NAME */}

              <div className="form-group">

                <label>
                  YOUR NAME
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />

              </div>


              {/* EMAIL */}

              <div className="form-group">

                <label>
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />

              </div>


              {/* MESSAGE */}

              <div className="form-group">

                <label>
                  MESSAGE
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows="7"
                  required
                />

              </div>


              {/* MESSAGE */}

              {successMsg && (
                <div className="success-message">
                  {successMsg}
                </div>
              )}

              {errorMsg && (
                <div className="error-message">
                  {errorMsg}
                </div>
              )}


              {/* SUBMIT */}

              <button
                type="submit"
                className="send-button"
                disabled={loading}
              >

                {loading ? (
                  <>
                    Sending...
                    <span className="loader"></span>
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane />
                  </>
                )}

              </button>

            </form>


            {/* FORM FOOTER */}

            <div className="form-footer">

              <span>
                <i></i>
                SECURE CONNECTION
              </span>

              <span>
                EMAILJS POWERED
              </span>

            </div>

          </div>

        </div>


        {/* ================= BOTTOM ================= */}

        <div className="contact-bottom">

          <div></div>

          <p>
            HAVE AN IDEA? LET'S BUILD IT TOGETHER.
          </p>

          <div></div>

        </div>

      </div>

    </section>
    <Footer/>
   </>
  );
};

export default Contact;