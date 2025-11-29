import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-root">
      <nav className="home-nav" aria-label="Primary navigation">
        <div className="home-container nav-inner">
          <div className="brand">
            <div className="logo">PI</div>
            <span className="brand-name">Placement Interaction</span>
          </div>

          <div className="nav-actions">
            <Link to="/login" className="btn btn-link" aria-label="Login">Log in</Link>
            <Link to="/signup" className="btn btn-primary" aria-label="Sign up">Get started</Link>
          </div>
        </div>
      </nav>

      <header className="home-hero" role="banner">
        <div className="home-container hero-inner">
          <div className="hero-left">
            <h1 className="hero-title">Landing great roles starts here</h1>
            <p className="hero-sub">One clean, focused portal for students, employers and placement officers — faster onboarding, smarter matches, and clearer outcomes.</p>

            <div className="hero-cta">
              <Link to="/signup" className="btn btn-cta">Create account — it's free</Link>
              <Link to="/login" className="btn btn-outline">Already have an account?</Link>
            </div>

            <ul className="quick-features">
              <li>Curated job matches</li>
              <li>Manage your applications</li>
              <li>Role-based dashboards</li>
            </ul>
          </div>

          <div className="hero-right" aria-hidden="true">
            <div className="illustration">
              <div className="illus-card stud">Students</div>
              <div className="illus-card emp">Employers</div>
              <div className="illus-card off">Officers</div>
            </div>

            <div className="hero-highlight">
              <div className="highlight-stat">
                <strong>50+</strong>
                <span>Trusted companies</span>
              </div>

              <div className="highlight-stat">
                <strong>Thousands</strong>
                <span>Applications processed</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="features">
        <div className="home-container">
          <h2>Why teams choose Placement Interaction</h2>

          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🏃‍♀️</div>
              <strong>Quick starts</strong>
              <p>Onboard in minutes with a simple signup and clear role flows.</p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">💡</div>
              <strong>Smarter matches</strong>
              <p>Recommendations that surface relevant opportunities for students.</p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <strong>Secure & reliable</strong>
              <p>Role-based access and privacy-first data handling.</p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <strong>Actionable insights</strong>
              <p>Clear dashboards for employers and officers to speed decisions.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-container footer-inner">
          <div className="footer-left">© {new Date().getFullYear()} Placement Interaction</div>
          <div className="footer-right">Built with ♥ — <span className="muted">Privacy oriented • Easy to use</span></div>
        </div>
      </footer>
    </div>
  );
}
