import React from 'react'
import { Link } from 'react-router';
import SectionTitle from './SectionTitle';
import PageBanner from './PageBanner';
import ProjectCard from './ProjectCard';
import ServiceCard from './ServiceCard';
import CallToAction from './CallToAction';
import "./Hero.css"
import TechSection from './techsection/TechSection';
import CompanyMetric from './companyMetric/CompanyMetric';


const services = [
  [
    "✳",
    "AI Development",
    "Intelligent AI-powered solutions, machine learning models, chatbots, and business process automation."
  ],
  [
    "⌘",
    "Software Development",
    "Custom software solutions designed to streamline operations, improve productivity, and support business growth."
  ],
  [
    "🌐",
    "Web Development",
    "Modern, responsive, secure, and scalable websites and web applications tailored to your business needs."
  ],
  [
    "▣",
    "App Development",
    "High-performance Android and iOS applications delivering seamless user experiences and powerful functionality."
  ],
  [
    "◎",
    "IT Consulting",
    "Expert technology consulting, IT strategy, and digital transformation services to help businesses make smarter decisions."
  ],
  [
    "☁",
    "Digital Transformation",
    "Modernize legacy systems through cloud migration, microservices architecture, automated CI/CD pipelines, and integrated data solutions."
  ]
];

const projects = [
  ["/images/ecommerc.jpg", "E-Commerce Platform", "Web Development", "React • Django • MySQL"],
  ["/images/business.jpg", "Business Management", "Software Development", "Python • Django • REST API"],
  ["/images/aisolution.jpg", "AI Solutions", "AI Development", "Python • AI • Automation"]
];

const jobs = [
  {
    title: "Python Developer",
    type: "Full Time",
    location: "Remote"
  },
  {
    title: "React JS Developer",
    type: "Internship",
    location: "India"
  }
];







function Hero() {
  return (
    <>
      <section className="hero background">
        <div className="container hero-grid">
          <div>
            <span className="anim eyebrow">
              YOUR TECHNOLOGY PARTNER
            </span>

            <h1 className=' anim boldline'>
              Innovate Ideas.
              <br />
              <span>Build Digital</span>
              <br />
              Futures.
            </h1>

            <p className=' anim content'>
              We deliver innovative software, AI,
              web and mobile solutions to help
              businesses grow in the digital world.
            </p>

            <div className=" anim hero-buttons flex-col md:flex-row w-full">
              <Link to="/services" className="primary-button w-full md:w-fit text-center">
                Explore Services ↗
              </Link>

              <Link to="/contact" className="secondary-button w-full md:w-fit text-center">
                Get in Touch →
              </Link>
            </div>

            <div className=" anim tagline">
              INNOVATE <span>•</span> DEVELOP <span>•</span> GROW
            </div>
          </div>

          <div className="hero-visual">
            <div className="circle circle-one"></div>
            <div className="circle circle-two">

              <div className="floating-card top-card">
                ✦ Intelligent Solutions </div>

              <div className="floating-card bottom-card">
                ↗ Business Growth</div>

              <div className="floating-card left-card">
                ✦ Innovative Technology </div>

              <div className="floating-card right-card">
                ↗ Digital Excellence</div>

            </div>

            <div className="visual-card">
              <h2>ZenGs Software Solution</h2>
              <span>Technology for tomorrow</span>
            </div>


          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            subtitle="WHAT WE DO"
            title="Our Technology Services"
            description="Innovative solutions designed to transform your business."
          />

          <div className="content-grid">
            {services.map((service) => (
              <ServiceCard
                key={service[1]}
                service={service}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section light-section">
        <div className="container two-column">
          <div>
            <span className="eyebrow">ABOUT OUR COMPANY</span>
            <h2>
              Technology that
              <span> moves businesses forward.</span>
            </h2>
            <p>
              ZenGs Software Solution is focused on software
              development, digital transformation,
              AI solutions and modern application
              development.
            </p>
            <Link to="/about" className="primary-button">
              Discover Our Company →
            </Link>
          </div>

          <div className="feature-box">
            <h3>Our Vision</h3>
            <p>
              To create innovative technology that
              makes businesses smarter, faster and
              more successful.
            </p>
            <h3>Our Mission</h3>
            <p>
              Deliver reliable, scalable and
              customer-focused digital solutions.
            </p>
          </div>
        </div>
      </section>

      <CompanyMetric />
      <TechSection />
      
      <section className="section">
        <div className="container">
          <SectionTitle
            subtitle="OUR WORK"
            title="Featured Projects"
          />


          <div className="content-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project[0]}
                project={project}
              />
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}


export default Hero;