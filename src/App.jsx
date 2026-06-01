import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function App() {

  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([]);
  const [qualifications, setQualifications] = useState([]);

  useEffect(() => {

    axios
      .get("https://portfolio-backend-gxn0.onrender.com/api/profile/")
      .then((response) => {
        setProfile(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get("https://portfolio-backend-gxn0.onrender.com/api/projects/")
      .then((response) => {
        setProjects(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get("https://portfolio-backend-gxn0.onrender.com/api/qualifications/")
      .then((response) => {
        setQualifications(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            Salim Portfolio
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>

              <li className="nav-item">
              <a className="nav-link" href="#qualifications">
                Qualifications
              </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#skills">
                  Skills
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#projects">
                  Projects
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>

            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6 text-center text-md-start">

              <h1 className="hero-title">
                Hello, I'm {profile.name}
              </h1>

              <p className="hero-text">
               {profile.course} Student | Django Developer |
                Machine Learning Enthusiast
              </p>

              <a
                href="/cv.pdf"
                download
                className="btn btn-primary btn-lg mt-3"
              >
                Download CV
              </a>

              <div className="mt-4 d-flex gap-3 justify-content-center justify-content-md-start">

                <a href="#" className="text-white fs-3">
                  <FaGithub />
                </a>

                <a href="#" className="text-white fs-3">
                  <FaLinkedin />
                </a>

                <a href="#" className="text-white fs-3">
                  <FaEnvelope />
                </a>

              </div>
            </div>

            <div className="col-md-6 text-center mt-5 mt-md-0">

              <img
                src="/profile.jpeg"
                alt="Profile"
                className="img-fluid rounded-circle shadow profile-image"
              />

            </div>

          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="p-5">
        <div className="container">

          <h2 className="text-center section-title">
            About Me
          </h2>

          <div className="row justify-content-center">
            <div className="col-md-8 text-center">

              <p>
                <p>
  I am a Data Science student passionate about transforming data into meaningful
  insights and developing technology-driven solutions. My interests include machine
  learning, artificial intelligence, web development, and cloud technologies.
  I have experience working with Python, Django, React, and data analytics tools
  to build projects ranging from web applications to intelligent systems. I am
  committed to continuous learning and leveraging technology to solve real-world
  challenges and support data-driven decision making.
</p>
              </p>

            </div>
          </div>

        </div>
      </section>

           {/* Qualifications */}
{/* Qualifications */}
<section id="qualifications" className="p-5 bg-light">
  <div className="container">

    <h2 className="text-center section-title">
      Qualifications
    </h2>

    <div className="row g-4">

      {qualifications.map((item, index) => (
        <div className="col-md-4" key={index}>

          <div className="card custom-card shadow p-4 h-100 text-center">

            <h4>{item}</h4>

          </div>

        </div>
      ))}

    </div>
  </div>
</section>
      {/* Skills */}
      <section id="skills" className="bg-light p-5">
  <div className="container">

    <h2 className="text-center section-title">
      Skills
    </h2>

    <div className="row g-4">

      {profile.skills?.map((skill, index) => (
        <div className="col-md-3" key={index}>
          <div className="card custom-card shadow skill-card">
            <h4>{skill}</h4>
          </div>
        </div>
      ))}

    </div>

  </div>
</section>

      {/* Projects */}
      <section id="projects" className="p-5">
        <div className="container">

          <h2 className="text-center section-title">
            Projects
          </h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card custom-card shadow project-card h-100">

                <h4>EMIS System</h4>

                <p>
                  Education management system for handling
                  academic records and student management.
                </p>

                <button className="btn btn-dark">
                  View Project
                </button>

              </div>
            </div>

            <div className="col-md-4">
              <div className="card custom-card shadow project-card h-100">

                <h4>Car Booking System</h4>

                <p>
                  Online car reservation platform
                  developed using Django framework.
                </p>

                <button className="btn btn-dark">
                  View Project
                </button>

              </div>
            </div>

            <div className="col-md-4">
              <div className="card custom-card shadow project-card h-100">

                <h4>Anomaly Detection</h4>

                <p>
                  AI-based payment anomaly detection
                  using machine learning techniques.
                </p>

                <button className="btn btn-dark">
                  View Project
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section p-5">
        <div className="container text-center">

          <h2 className="section-title">
            Contact Me
          </h2>

                    <p>
            Email: salimsunda06@gmail.com
          </p>

          <p>
            Phone: +255 777 089 837
          </p>

<p>
  Location: Zanzibar, Tanzania
</p>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 Salim Portfolio. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default App;