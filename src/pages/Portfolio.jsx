import React from 'react'


import Header from '../components/Header';
import Footer from '../components/Footer';


function Portfolio() {

  const projectCategories = [
    {
      id: 1,
      value: "all",
      label: "All"
    },
    {
      id: 2,
      value: "finance",
      label: "Finance"
    },
    {
      id: 3,
      value: "healthcare",
      label: "Healthcare"
    },
    {
      id: 4,
      value: "ecommerce",
      label: "E-Commerce"
    },
    {
      id: 5,
      value: "education",
      label: "Education"
    },
    {
      id: 6,
      value: "realestate",
      label: "Real Estate"
    }
  ];



  const projects = [
    {
      id: 1,
      category: "finance",
      categoryLabel: "FINANCE",
      image: "images/image_1.png",
      imageAlt: "FinCore Ledger Platform preview",
      title: "FinCore Ledger Platform",
      description:
        "Multi-currency settlement and automated reconciliation engine with audit logging.",
      technologies: ["React", "Django REST", "MySQL"],
      link: "#project-fincore",
      linkText: "View Project"
    },
    {
      id: 2,
      category: "healthcare",
      categoryLabel: "HEALTHCARE",
      image: "images/image_2.png",
      imageAlt: "MedFlow Clinical Suite preview",
      title: "MedFlow Clinical Suite",
      description:
        "AI-assisted patient intake, diagnostic scheduling, and clinical triage portal.",
      technologies: ["Python AI", "React", "AWS"],
      link: "#project-medflow",
      linkText: "View Project"
    },
    {
      id: 3,
      category: "ecommerce",
      categoryLabel: "E-COMMERCE",
      image: "images/image_3.png",
      imageAlt: "RetailPulse Commerce Cloud preview",
      title: "RetailPulse Commerce Cloud",
      description:
        "Omnichannel inventory sync, B2B checkout, and warehouse fulfillment telemetry.",
      technologies: ["Next.js", "Django", "Docker"],
      link: "#project-retailpulse",
      linkText: "View Project"
    },
    {
      id: 4,
      category: "education",
      categoryLabel: "EDUCATION",
      image: "images/image_4.png",
      imageAlt: "EduFlow Campus Portal preview",
      title: "EduFlow Campus Portal",
      description:
        "Unified student enrollment, course delivery, and automated grading analytics.",
      technologies: ["React", "Python", "MySQL"],
      link: "#project-eduflow",
      linkText: "View Project"
    },
    {
      id: 5,
      category: "realestate",
      categoryLabel: "REAL ESTATE",
      image: "images/image_3.png",
      imageAlt: "PropGrid Asset Suite preview",
      title: "PropGrid Asset Suite",
      description:
        "Commercial lease management, tenant billing, and portfolio yield analytics.",
      technologies: ["React", "Django REST", "PostgreSQL"],
      link: "#project-propgrid",
      linkText: "View Project"
    },
    {
      id: 6,
      category: "finance",
      categoryLabel: "ENTERPRISE",
      image: "images/image_4.png",
      imageAlt: "OpsCore Enterprise Suite preview",
      title: "OpsCore Enterprise Hub",
      description:
        "Internal resource planning, vendor procurement, and executive reporting suite.",
      technologies: ["TypeScript", "Django", "MySQL"],
      link: "#project-opscore",
      linkText: "View Project"
    }
  ];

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

            {/* ==================projectCategories =================== */}

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-gutter-sm pt-2"
            >
              {projectCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  data-filter={category.value}
                  className={`filter-btn px-4 py-2 rounded-full font-body text-label-sm md:text-label-md transition-colors ${category.value === "all"
                    ? "bg-light-primary text-light-on-primary"
                    : "bg-light-surface border border-light-outline text-light-on-surface hover:border-brand-blue"
                    }`}
                >
                  <span>{category.label}</span>
                </button>
              ))}
            </div>

          </div>
        </section>

        {/* <!-- Project Grid --> */}
        <section className="bg-light-surface py-12 md:py-section-lg border-b border-light-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">

            {projects.map((project) => (
              <article
                key={project.id}
                data-category={project.category}
                className="project-card h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-52 object-cover border-b border-light-outline"
                  />

                  <div className="p-6 flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary">
                      {project.categoryLabel} • SAMPLE PROJECT
                    </span>

                    <h2 className="font-headline text-title-md md:text-title-lg text-light-on-surface">
                      {project.title}
                    </h2>

                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-gutter-xs pt-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline font-mono text-mono-sm text-light-on-surface"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <footer className="px-6 py-4 border-t border-light-outline">
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-md md:text-label-lg text-light-primary hover:text-primary-10"
                  >
                    <span>{project.linkText}</span>

                    <span className="material-symbols-outlined text-title-md">
                      arrow_forward
                    </span>
                  </a>
                </footer>
              </article>
            ))}

          </div>
        </section>

      </main>

      {/* end main */}

      <Footer />
    </>
  );
}

export default Portfolio