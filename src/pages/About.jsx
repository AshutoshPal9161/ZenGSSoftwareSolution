import React from 'react'
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router';

function About() {
  return (
    <>
      <Header />
      {/* <PageBanner
        subtitle="ABOUT ZENGS SOFTWARE SOLUTION"
        title="We Build Technology for a Better Tomorrow."
        description="We combine innovation, creativity and engineering to develop meaningful digital solutions."
      /> */}

      {/* main section */}

      <main id="about" className="flex-1">

        {/* Company Introduction Hero */}
        <section className="bg-light-surface-subtle w-full flex justify-center py-12 md:py-20 lg:p-23">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-12">
            <div className="col-span-6 p-5 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                <span className="font-mono text-mono-sm text-light-on-primary-container uppercase" data-design-text-token="mono-sm">ABOUT ZenGs Software Solution</span>
              </div>

              <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-headline-md md:text-[clamp(2.125rem,9vw,3.75rem)] leading-tight text-light-secondary text-balance">Engineering Software That Powers Resilient Businesses</h1>

              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">
                Founded on the principles of Innovate, Develop, and Grow, ZenGs Software Solution is a full-cycle IT services and software engineering partner helping organizations modernize operations and ship dependable digital products.
              </p>
            </div>

            <div className="col-span-6">
              <div className="bg-light-surface border border-light-outline rounded-xl p-3 shadow-sm">
                <img src="images/image_1.png" alt="Lala Infotech software architects collaborating in a modern studio" className="w-full h-auto rounded-lg object-cover shrink-0" />
              </div>
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="bg-light-surface py-section-lg border-b border-light-outline">
          <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 lg:gap-12 md:py-6">
            <div className="flex flex-col gap-gutter-sm w-full min-w-0 ">
              <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">WHO WE ARE</span>
              <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary text-balance font-medium" data-design-text-token="headline-lg">
                A Pragmatic Technology Partner From Architecture to Scale
              </h2>
            </div>
            <div className=" flex flex-col gap-gutter-md w-full min-w-0">
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty my-2 md:px-5" data-design-text-token="body-lg">
                We bring together AI specialists, full-stack engineers, product designers, and cloud architects under one disciplined delivery model. Rather than shipping short-lived prototypes, we build clean, modular platforms engineered for long-term maintainability.
              </p>
              <p className="font-body text-body-sm md:-body-md text-light-on-surface-variant text-pretty md:px-5" data-design-text-token="body-md">
                Whether partnering with high-growth startups or established enterprises across healthcare, finance, retail, and manufacturing, we align every technical decision with measurable operational clarity.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-light-surface-subtle py-section-lg  w-full ">


          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row gap-6 md:gap-8 items-stretch">

            {/* Mission Card */}
            <article className=" w-full min-w-0 h-full bg-light-surface border border-light-outline rounded-lg p-6 md:p-8 shadow-sm flex flex-col gap-5">

              <div className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-md bg-light-primary-container text-light-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  flag
                </span>
              </div>

              <span className="font-mono text-mono-sm text-light-primary">
                OUR MISSION
              </span>

              <h2 className="font-headline text-headline-sm md:text-headline-md text-light-secondary">
                Deliver Reliable, High-Impact Software
              </h2>

              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                To empower businesses worldwide with thoughtfully architected software,
                applied AI, and transparent engineering execution that turns complex
                operational challenges into competitive advantages.
              </p>

            </article>

            {/* Vision Card */}
            <article className="w-full min-w-0 h-full bg-brand-navy border border-dark-outline rounded-lg p-6 md:p-8 shadow-sm flex flex-col gap-5">

              <div className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-md bg-dark-surface-container text-brand-orange">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  visibility
                </span>
              </div>

              <span className="font-mono text-mono-sm text-brand-orange">
                OUR VISION
              </span>

              <h2 className="font-headline text-headline-sm md:text-headline-md text-dark-on-surface">
                Set the Benchmark for Modern IT Partnerships
              </h2>

              <p className="font-body text-body-sm md:text-body-md text-dark-on-surface-variant text-pretty">
                To be recognized globally as the engineering partner of choice for
                organizations seeking clean architecture, ethical AI integration,
                and enduring digital growth.
              </p>

            </article>

          </div>


        </section>

        {/* Core Values */}
        <section className="bg-light-surface py-section-lg border-2 border-light-outline ">

          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 md:gap-10">

            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">CORE VALUES</span>
              <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary text-balance" data-design-text-token="display-md">
                Principles That Guide Every Sprint
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">precision_manufacturing</span>
                <h3 className="font-headline text-title-md md:text-title-lg  text-light-on-surface mt-1" data-design-text-token="title-lg">Engineering Rigor</h3>
                <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">Clean codebases, automated testing, and peer-reviewed architecture built to last.</p>
              </article>

              <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">handshake</span>
                <h3 className="font-headline text-title-md md:text-title-lgg text-light-on-surface mt-1" data-design-text-token="title-lg">Radical Clarity</h3>
                <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">Honest timelines, proactive risk communication, and full visibility into delivery.</p>
              </article>

              <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">lightbulb</span>
                <h3 className="font-headline text-title-md md:text-title-lg text-light-on-surface mt-1" data-design-text-token="title-lg">Pragmatic Innovation</h3>
                <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">Adopting AI and cloud capabilities where they create real, measurable user value.</p>
              </article>

              <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">shield_lock</span>
                <h3 className="font-headline text-title-md md:text-title-lg text-light-on-surface mt-1" data-design-text-token="title-lg">Security Ownership</h3>
                <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">Data protection, role-based governance, and compliance embedded from day one.</p>
              </article>
            </div>
          </div>
        </section>

        {/* Our Approach & Why Choose Us */}
        <section className="bg-light-surface-subtle py-section-lg border-b border-light-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Our Approach */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">OUR APPROACH</span>
                <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary text-balance" data-design-text-token="headline-lg">
                  Structured Delivery From Discovery to Production
                </h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-2 gap-gutter-md items-stretch">
                <div className="bg-light-surface border border-light-outline rounded-lg p-4 md:p-5 flex flex-col gap-gutter-xs">
                  <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">explore</span>
                  <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface mt-1" data-design-text-token="title-md">Discovery &amp; Architecture</h3>
                  <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Requirements mapping, system blueprints, and milestone scoping before a single line of code is written.</p>
                </div>
                <div className="bg-light-surface border border-light-outline rounded-lg p-4 md:p-5 flex flex-col gap-gutter-xs">
                  <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">sync_alt</span>
                  <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface mt-1" data-design-text-token="title-md">Agile Sprint Execution</h3>
                  <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Two-week engineering iterations with live staging previews and continuous stakeholder feedback.</p>
                </div>
                <div className="bg-light-surface border border-light-outline rounded-lg p-4 md:p-5 flex flex-col gap-gutter-xs">
                  <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">fact_check</span>
                  <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface mt-1" data-design-text-token="title-md">Quality &amp; Security QA</h3>
                  <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Automated integration suites, performance benchmarking, and security audits prior to release.</p>
                </div>
                <div className="bg-light-surface border border-light-outline rounded-lg p-4 md:p-5 flex flex-col gap-gutter-xs">
                  <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">trending_up</span>
                  <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface mt-1" data-design-text-token="title-md">Launch &amp; Optimization</h3>
                  <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Zero-downtime deployment, observability dashboards, and ongoing SLA-backed evolution.</p>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="lg:col-span-5 md:flex flex-col gap-gutter-lg hidden">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">WHY CHOOSE US</span>
                <h2 className="font-headline text-headline-lg text-light-secondary text-balance" data-design-text-token="headline-lg">
                  Built for Long-Term Trust
                </h2>
              </div>

              <div className="bg-light-surface border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-brand-orange shrink-0 mt-0.5" aria-hidden="true">check_circle</span>
                  <div>
                    <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Full-Stack &amp; AI Depth</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-balance" data-design-text-token="body-sm">Unified React, Django, mobile, and ML engineering under one roof.</p>
                  </div>
                </div>
                <div className="border-t border-light-outline pt-4 flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-brand-orange shrink-0 mt-0.5" aria-hidden="true">check_circle</span>
                  <div>
                    <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Dedicated Senior Leads</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Direct access to principal architects rather than layers of account managers.</p>
                  </div>
                </div>
                <div className="border-t border-light-outline pt-4 flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-brand-orange shrink-0 mt-0.5" aria-hidden="true">check_circle</span>
                  <div>
                    <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Clean IP &amp; Documentation</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">100% client code ownership with structured developer handoff guides.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Introduction (Sample Leadership Profiles) */}
        <section className="bg-light-surface py-section-lg border-b border-light-outline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 md:gap-10">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">LEADERSHIP TEAM • SAMPLE PROFILES</span>
              <h2 className="font-headline text-headline-sm md:text-display-md text-light-secondary text-balance" data-design-text-token="display-md">
                Guided by Experienced Engineering Leaders
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                Sample leadership placeholders representing ZenGs Software Solution&#39;s core technical and delivery functions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col ">
                <img src="images/image_2.png" alt="Sample Chief Technology Officer portrait" className="w-full h-72 object-cover border-b border-light-outline" />
                <div className="p-6 flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">Ashutosh Pal — CTO</h3>
                  <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">CHIEF TECHNOLOGY OFFICER</span>
                  <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant mt-2" data-design-text-token="body-sm">
                    Leads enterprise system architecture, cloud governance, and technical strategy across global client engagements.
                  </p>
                </div>
              </article>

              <article className="h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col">
                <img src="images/image_3.png" alt="Sample Head of AI Engineering portrait" className="w-full h-72 object-cover border-b border-light-outline" />
                <div className="p-6 flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">Sandesh Yadav — Head of AI</h3>
                  <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">AI &amp; DATA ENGINEERING LEAD</span>
                  <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant mt-2" data-design-text-token="body-sm">
                    Oversees applied machine learning, enterprise LLM automation, and data pipeline reliability.
                  </p>
                </div>
              </article>

              <article className="h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col">
                <img src="images/image_4.png" alt="Sample VP of Delivery portrait" className="w-full h-72 object-cover border-b border-light-outline" />
                <div className="p-6 flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-md md:text-title-lg text-light-on-surface" data-design-text-token="title-lg">Pavan Pal — VP Delivery</h3>
                  <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">VP OF ENGINEERING DELIVERY</span>
                  <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant mt-2" data-design-text-token="body-sm">
                    Directs cross-functional agile pods, QA standards, and on-time production releases.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Company CTA */}
        <section className="bg-light-surface-subtle py-section-lg">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="bg-brand-navy rounded-xl p-6 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-10">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-mono text-mono-sm text-brand-orange" data-design-text-token="mono-sm">PARTNER WITH US</span>
                <h2 className="font-headline text-2xl md:text-display-md text-dark-on-surface text-balance" data-design-text-token="display-md">
                  Let&#39;s Architect Your Next Digital Initiative
                </h2>
                <p className="font-body md:text-body-lg text-dark-on-surface-variant text-pretty hidden md:block" data-design-text-token="body-lg">
                  Speak directly with our engineering leadership about your product roadmap, or explore open roles on our team.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md w-full md:w-fit">
                <Link to="/contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors duration-state-change  md:w-fit">
                  <span className="font-body text-label-sm md:text-label-lg text-light-on-primary" data-design-text-token="label-lg">Start a Project</span>
                </Link>

                <Link to="/careers" className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-brand-orange text-light-secondary hover:bg-tertiary-90 transition-colors duration-state-change  md:w-fit">
                  <span className="font-body text-label-sm md:text-label-lg" data-design-text-token="label-lg">View Careers</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* footer */}

      <Footer />

    </>
  );
}


export default About;