import React from "react";
import { Link } from "react-router-dom";
import "../css/Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <span className="badge">Student Workload Platform</span>

          <h1 className="hero-title">
            Plan your week. <span className="accent">Avoid overload.</span>
          </h1>

          <p className="hero-subtitle">
            Track assignments, estimate study hours, and get a weekly workload
            snapshot. Advisors see anonymous trends to improve program pacing.
          </p>

          <div className="hero-actions">
            <Link className="btn-primary" to="/login">
              Get Started
            </Link>
            <Link className="btn-secondary" to="/books">
              Explore Demo
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">1</div>
              <div className="stat-label">Weekly plan</div>
            </div>
            <div className="stat">
              <div className="stat-number">2</div>
              <div className="stat-label">Overload alerts</div>
            </div>
            <div className="stat">
              <div className="stat-number">3</div>
              <div className="stat-label">Advisor insights</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="mock-card">
            <div className="mock-header">
              <div className="dot" />
              <div className="dot" />
              <div className="dot" />
            </div>

            <div className="mock-title">This Week</div>

            <div className="mock-row">
              <span>Assignments</span>
              <strong>6</strong>
            </div>
            <div className="mock-row">
              <span>Estimated Hours</span>
              <strong>18.5h</strong>
            </div>
            <div className="mock-row">
              <span>Overload Risk</span>
              <strong className="warn">Medium</strong>
            </div>

            <div className="mock-bars">
              <div className="bar" style={{ height: "45%" }} />
              <div className="bar" style={{ height: "70%" }} />
              <div className="bar" style={{ height: "55%" }} />
              <div className="bar" style={{ height: "85%" }} />
              <div className="bar" style={{ height: "40%" }} />
              <div className="bar" style={{ height: "65%" }} />
              <div className="bar" style={{ height: "50%" }} />
            </div>

            <div className="mock-footer">
              Tip: Spread heavy labs earlier in the week.
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2 className="section-title">What you can do</h2>
        <p className="section-subtitle">
          Built like a real internal tool: secure login, role-based dashboards,
          and clean analytics.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Track Courses & Assignments</h3>
            <p>Add due dates, estimate hours, and mark progress.</p>
          </div>

          <div className="feature-card">
            <h3>Weekly Workload Summary</h3>
            <p>See your total hours and upcoming deadlines at a glance.</p>
          </div>

          <div className="feature-card">
            <h3>Overload Warnings</h3>
            <p>Get alerts when a week becomes unrealistic to manage.</p>
          </div>

          <div className="feature-card">
            <h3>Advisor Analytics</h3>
            <p>Anonymous trends to spot heavy weeks and high-stress courses.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta-card">
          <div>
            <h2>Ready to build a better semester?</h2>
            <p>Login to start tracking your workload in minutes.</p>
          </div>
          <Link className="btn-primary" to="/login">
            Login
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
