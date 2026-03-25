import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import EduShare from "../image/EduShare.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      <nav className="home-navbar">
        <div className="home-logo">EduShare</div>
        <div className="home-nav-buttons">
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>
      </nav>


      <section className="home-hero" style={{ backgroundImage: `url(${EduShare})` }}>

        <div className="hero-overlay"></div>

        <div className="hero-text">
          <h1>Welcome to EduShare</h1>
          <p>Learn, Create, and Share Courses Easily!</p>
          <button onClick={() => navigate("/register")}>Get Started</button>
        </div>
      </section>

      <section className="home-features">
        <h2>Why Choose EduShare?</h2>
        <div className="features-cards">
          <div className="feature-card">
            <h3>Create Courses</h3>
            <p>Design your own courses with videos, PDFs, and quizzes.</p>
          </div>
          <div className="feature-card">
            <h3>Friendly Learning</h3>
            <p>Intuitive dashboard and interactive lessons for smooth learning.</p>
          </div>
          <div className="feature-card">
            <h3>Track Progress</h3>
            <p>Check your progress, complete courses, and get certified.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <p>Contact Us: info@edushare.com | +91 1234567890</p>
        <p>© 2026 EduShare. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;