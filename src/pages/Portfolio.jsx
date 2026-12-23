import React from 'react'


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
      {/* <PageBanner
        subtitle="OUR PORTFOLIO"
        title="Ideas Turned Into Digital Experiences"
        description="Discover selected software and application projects."
      />

      <section classNameName="section">
        <div classNameName="container grid1">
          {projects.map((project) => (
            <ProjectCard
              key={project[0]}
              project={project}
            />
          ))}
        </div>
      </section> */}


      {/* main section */}

      <main id="portfolio" className="flex-1">

        {/* <!-- Portfolio Hero + Interactive Category Filters --> */}
        <section className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-section-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
              <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
              <span className="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">SAMPLE CASE STUDIES • PORTFOLIO</span>
            </div>

            <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-headline-md md:text-[clamp(2.125rem,9vw,3.75rem)] leading-tight text-light-secondary text-balance max-w-4xl">
              Engineering Outcomes Across Industries
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">
              Explore representative software, AI, and web platform engagements illustrating our architecture and delivery standards.
            </p>

            <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap items-center gap-gutter-sm pt-2">
              <button type="button" data-filter="all" className="filter-btn px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-label-sm md:text-label-md transition-colors">
                <span data-design-text-token="label-md">All </span>
              </button>
              <button type="button" data-filter="finance" className="filter-btn px-4 py-2 rounded-full bg-light-surface border border-light-outline text-light-on-surface hover:border-brand-blue font-body text-label-sm md:text-label-md transition-colors">
                <span data-design-text-token="label-md">Finance</span>
              </button>
              <button type="button" data-filter="healthcare" className="filter-btn px-4 py-2 rounded-full bg-light-surface border border-light-outline text-light-on-surface hover:border-brand-blue font-body text-label-sm md:text-label-md transition-colors">
                <span data-design-text-token="label-md">Healthcare</span>
              </button>
              <button type="button" data-filter="ecommerce" className="filter-btn px-4 py-2 rounded-full bg-light-surface border border-light-outline text-light-on-surface hover:border-brand-blue font-body text-label-sm md:text-label-md transition-colors">
                <span data-design-text-token="label-md">E-Commerce</span>
              </button>
              <button type="button" data-filter="education" className="filter-btn px-4 py-2 rounded-full bg-light-surface border border-light-outline text-light-on-surface hover:border-brand-blue font-body text-label-sm md:text-label-md transition-colors">
                <span data-design-text-token="label-md">Education</span>
              </button>
              <button type="button" data-filter="realestate" className="filter-btn px-4 py-2 rounded-full bg-light-surface border border-light-outline text-light-on-surface hover:border-brand-blue font-body text-label-sm md:text-label-md transition-colors">
                <span data-design-text-token="label-md">Real Estate</span>
              </button>
            </div>
          </div>
        </section>

        {/* <!-- Project Grid --> */}
        <section className="bg-light-surface py-12 md:py-section-lg border-b border-light-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">

            {/* <!-- Project 1 --> */}
            <article data-category="finance" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="project-card h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <img src="images/image_1.png" alt="FinCore Ledger Platform preview" className="w-full h-52 object-cover border-b border-light-outline" />
                  <div className="p-6 flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">FINANCE • SAMPLE PROJECT</span>
                    <h2 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">FinCore Ledger Platform</h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">
                      Multi-currency settlement and automated reconciliation engine with audit logging.
                    </p>
                    <div className="flex flex-wrap gap-gutter-xs pt-2">
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">React</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">Django REST</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">MySQL</span>
                    </div>
                  </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline">
                <a href="#project-fincore" className="inline-flex items-center gap-gutter-xs font-body text-label-md md:text-label-lg text-light-primary hover:text-primary-10">
                  <span data-design-text-token="label-lg">View Project</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </footer>
            </article>

            {/* <!-- Project 2 --> */}
            <article data-category="healthcare" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="project-card h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <img src="images/image_2.png" alt="MedFlow Clinical Suite preview" className="w-full h-52 object-cover border-b border-light-outline" />
                  <div className="p-6 flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">HEALTHCARE • SAMPLE PROJECT</span>
                    <h2 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">MedFlow Clinical Suite</h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">
                      AI-assisted patient intake, diagnostic scheduling, and clinical triage portal.
                    </p>
                    <div className="flex flex-wrap gap-gutter-xs pt-2">
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">Python AI</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">React</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">AWS</span>
                    </div>
                  </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline">
                <a href="#project-medflow" className="inline-flex items-center gap-gutter-xs font-body text-label-md md:text-label-lg text-light-primary hover:text-primary-10">
                  <span data-design-text-token="label-lg">View Project</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </footer>
            </article>

            {/* <!-- Project 3 --> */}
            <article data-category="ecommerce" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="project-card h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <img src="images/image_3.png" alt="RetailPulse Commerce Cloud preview" className="w-full h-52 object-cover border-b border-light-outline" />
                  <div className="p-6 flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">E-COMMERCE • SAMPLE PROJECT</span>
                    <h2 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">RetailPulse Commerce Cloud</h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">
                      Omnichannel inventory sync, B2B checkout, and warehouse fulfillment telemetry.
                    </p>
                    <div className="flex flex-wrap gap-gutter-xs pt-2">
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">Next.js</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">Django</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">Docker</span>
                    </div>
                  </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline">
                <a href="#project-retailpulse" className="inline-flex items-center gap-gutter-xs font-body text-label-md md:text-label-lg text-light-primary hover:text-primary-10">
                  <span data-design-text-token="label-lg">View Project</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </footer>
            </article>

            {/* <!-- Project 4 --> */}
            <article data-category="education" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="project-card h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <img src="images/image_4.png" alt="EduFlow Campus Portal preview" className="w-full h-52 object-cover border-b border-light-outline" />
                  <div className="p-6 flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">EDUCATION • SAMPLE PROJECT</span>
                    <h2 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">EduFlow Campus Portal</h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">
                      Unified student enrollment, course delivery, and automated grading analytics.
                    </p>
                    <div className="flex flex-wrap gap-gutter-xs pt-2">
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">React</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">Python</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">MySQL</span>
                    </div>
                  </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline">
                <a href="#project-eduflow" className="inline-flex items-center gap-gutter-xs font-body text-label-md md:text-label-lg text-light-primary hover:text-primary-10">
                  <span data-design-text-token="label-lg">View Project</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </footer>
            </article>

            {/* <!-- Project 5 --> */}
            <article data-category="realestate" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="project-card h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <img src="images/image_3.png" alt="PropGrid Asset Suite preview" className="w-full h-52 object-cover border-b border-light-outline" />
                  <div className="p-6 flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">REAL ESTATE • SAMPLE PROJECT</span>
                    <h2 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">PropGrid Asset Suite</h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">
                      Commercial lease management, tenant billing, and portfolio yield analytics.
                    </p>
                    <div className="flex flex-wrap gap-gutter-xs pt-2">
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">React</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">Django REST</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">PostgreSQL</span>
                    </div>
                  </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline">
                <a href="#project-propgrid" className="inline-flex items-center gap-gutter-xs font-body text-label-md md:text-label-lg text-light-primary hover:text-primary-10">
                  <span data-design-text-token="label-lg">View Project</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </footer>
            </article>

            {/* <!-- Project 6 --> */}
            <article data-category="finance" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="project-card h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <img src="images/image_4.png" alt="OpsCore Enterprise Suite preview" className="w-full h-52 object-cover border-b border-light-outline" />
                  <div className="p-6 flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">ENTERPRISE • SAMPLE PROJECT</span>
                    <h2 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">OpsCore Enterprise Hub</h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">
                      Internal resource planning, vendor procurement, and executive reporting suite.
                    </p>
                    <div className="flex flex-wrap gap-gutter-xs pt-2">
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">TypeScript</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">Django</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">MySQL</span>
                    </div>
                  </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline">
                <a href="#project-opscore" className="inline-flex items-center gap-gutter-xs font-body text-label-md md:text-label-lg text-light-primary hover:text-primary-10">
                  <span data-design-text-token="label-lg">View Project</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </footer>
            </article>

          </div>
        </section>

      </main>

      {/* end main */}

      <Footer />
    </>
  );
}

export default Portfolio