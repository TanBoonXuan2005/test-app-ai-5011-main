import React, { Component } from "react";
import "../css/styles-home.css";

class Home extends Component {
  render() {
    return (
      <div className="home-wrapper">
        <div className="gradient-bg"></div>

        <div className="container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              AI Chatbot Test Application
            </div>

            <h1 className="hero-title">
              Hello! <span>Welcome</span>
            </h1>

            <p className="hero-subtitle">
              This is a <strong>test website</strong> made for{" "}
              <strong>5.00.1 - Coding with an AI Chatbot</strong>. It's a collection
              of components that do not <i>necessarily</i> belong together, but hey,
              it makes for a good test application!
            </p>

            {/* Stats */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">04</div>
                <div className="stat-label">Total Pages</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">100%</div>
                <div className="stat-label">Functional</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">React</div>
                <div className="stat-label">Built With</div>
              </div>
            </div>
          </section>

          {/* Cards Section */}
          <section className="cards-section">
            <div className="section-header">
              <div className="section-label">Explore</div>
              <h2 className="section-title">Available Components</h2>
              <p className="section-description">
                Navigate through our collection of test components, each demonstrating different functionality and design approaches.
              </p>
            </div>

            <div className="cards-grid">
              <a href="/" className="page-card">
                <div className="card-icon-wrapper">
                  <div className="card-icon">🏠</div>
                </div>
                <div className="card-content">
                  <h3 className="card-path">/</h3>
                  <p className="card-description">
                    The website's landing page. This page gives general information on using the website.
                  </p>
                  <div className="card-arrow">→</div>
                </div>
              </a>

              <a href="/counter" className="page-card">
                <div className="card-icon-wrapper">
                  <div className="card-icon">🔢</div>
                </div>
                <div className="card-content">
                  <h3 className="card-path">/counter</h3>
                  <p className="card-description">
                    A simple counter application that keeps track of entries and exits.
                  </p>
                  <div className="card-arrow">→</div>
                </div>
              </a>

              <a href="/grades" className="page-card">
                <div className="card-icon-wrapper">
                  <div className="card-icon">📊</div>
                </div>
                <div className="card-content">
                  <h3 className="card-path">/grades</h3>
                  <p className="card-description">
                    A simple grade calculation application that keeps track of score and total.
                  </p>
                  <div className="card-arrow">→</div>
                </div>
              </a>

              <a href="/triangle" className="page-card">
                <div className="card-icon-wrapper">
                  <div className="card-icon">📐</div>
                </div>
                <div className="card-content">
                  <h3 className="card-path">/triangle</h3>
                  <p className="card-description">
                    A simple application that solves for the area of a triangle.
                  </p>
                  <div className="card-arrow">→</div>
                </div>
              </a>
            </div>
          </section>

          {/* Footer */}
          <footer className="footer">
            <p>© 2026 Test Application. Built with React and AI assistance.</p>
          </footer>
        </div>
      </div>
    );
  }
}

export default Home;