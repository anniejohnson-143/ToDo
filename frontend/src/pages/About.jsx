import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-hero">
        <div className="about-content">
          <h1>About TickItOff</h1>
          <p>Empowering productivity through intelligent task management</p>
        </div>
      </div>
      
      <div className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Our Mission</h2>
              <p>
                TickItOff was created with a simple mission: to help people stay organized 
                and productive in their daily lives. We believe that effective task management 
                is the foundation of success, and our platform provides the tools you need 
                to achieve your goals.
              </p>
              <p>
                Whether you're a student juggling assignments, a professional managing 
                multiple projects, or someone who wants to stay on top of personal tasks, 
                TickItOff adapts to your needs and helps you maintain focus on what truly matters.
              </p>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <span>📋</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="values-section">
        <div className="container">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Simplicity</h3>
              <p>We believe in keeping things simple and intuitive. No complex interfaces or overwhelming features.</p>
            </div>
            <div className="value-card">
              <h3>Reliability</h3>
              <p>Your data is important to us. We ensure your tasks and information are always secure and accessible.</p>
            </div>
            <div className="value-card">
              <h3>Efficiency</h3>
              <p>Every feature is designed to save you time and help you accomplish more with less effort.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="team-section">
        <div className="container">
          <h2>Built with ❤️</h2>
          <p>
            TickItOff is built using modern web technologies including React, Node.js, 
            and MongoDB. We're committed to continuous improvement and regularly update 
            our platform with new features and enhancements based on user feedback.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
