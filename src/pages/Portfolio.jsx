import React from 'react'
import PageBanner from '../components/hero/PageBanner';

import "./pages.css"
import ProjectCard from '../components/hero/ProjectCard';
import Header from '../components/Header';
import Footer from '../components/Footer';

const projects = [
  ["E-Commerce Platform", "Web Development", "React • Django • MySQL"],
  ["Business Management", "Software Development", "Python • Django • REST API"],
  ["AI Solutions", "AI Development", "Python • AI • Automation"]
];

function Portfolio() {

  return (
    <>
      <Header />
      <PageBanner
        subtitle="OUR PORTFOLIO"
        title="Ideas Turned Into Digital Experiences"
        description="Discover selected software and application projects."
      />

      <section className="section">
        <div className="container grid1">
          {projects.map((project) => (
            <ProjectCard
              key={project[0]}
              project={project}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Portfolio