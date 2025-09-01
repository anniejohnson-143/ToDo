import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">TickItOff</h1>
          <p className="hero-subtitle">Your Personal Task Manager</p>
          <p className="hero-description">
            Stay organized, boost productivity, and never miss a deadline again. 
            TickItOff helps you manage your tasks efficiently with a beautiful, 
            intuitive interface.
          </p>
          <div className="hero-buttons">
            <Link to="/login" className="btn btn-primary">
              Get Started
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </div>
      
      <div className="features-section">
        <h2>Why Choose TickItOff?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Easy Task Management</h3>
            <p>Create, edit, and organize your tasks with ease</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Priority Setting</h3>
            <p>Set priorities to focus on what matters most</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Progress Tracking</h3>
            <p>Monitor your productivity with detailed statistics</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Private</h3>
            <p>Your data is safe with our secure authentication</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
