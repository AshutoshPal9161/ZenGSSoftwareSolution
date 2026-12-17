import React from 'react'
import CallToAction from '../components/hero/CallToAction';
import PageBanner from '../components/hero/PageBanner';
import Header from '../components/Header';

import "./pages.css"

function About() {
  return (
    <>
      <Header />
      <PageBanner
        subtitle="ABOUT ZENGS SOFTWARE SOLUTION"
        title="We Build Technology for a Better Tomorrow."
        description="We combine innovation, creativity and engineering to develop meaningful digital solutions."
      />
      <section className="section">
        <div className="container two-column">
          <div>
            <h2>Who We Are</h2>
            <p>
              ZenGs Software Solution is a technology company
              focused on AI development, software
              engineering, web development,
              application development and IT consulting.
            </p>
          </div>

          <div className="feature-box">
            <h2>Innovate • Develop • Grow</h2>
            <p>
              We believe in building technology
              that solves real-world problems.
            </p>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}


export default About;