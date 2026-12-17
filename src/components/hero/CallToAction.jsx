import React from 'react'
import { Link } from 'react-router';


function CallToAction() {
  return (
    <section className="cta-section">
      <div className="container cta">
        <div>
          <span className="eyebrow">LET'S WORK TOGETHER</span>
          <h2>Have an idea? Let's build it.</h2>
          <p>Turn your ideas into digital experiences.</p>
        </div>
        <Link to="/contact" className="orange-button">
          Start a Project ↗
        </Link>
      </div>
    </section>
  );
}

export default CallToAction