import React from 'react'
import Header from '../components/Header';
import "./pages.css"
import Footer from '../components/Footer';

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

function Careers() {
    return (
        <>
            <Header />
            {/* <PageBanner
                subtitle="CAREERS AT ZENGS SOFTWARE SOLUTION"
                title="Grow Your Career With Us"
                description="Join a team of curious minds, creative thinkers and technology enthusiasts."
            />

            <section className="section">
                <div className="container">
                    <SectionTitle
                        subtitle="JOIN OUR TEAM"
                        title="Current Opportunities"
                    />

                    {jobs.map((job) => (
                        <div className="job-card" key={job.title}>
                            <div>
                                <h3>{job.title}</h3>
                                <p>{job.type} • {job.location}</p>
                            </div>

                            <Link
                                to="/contact"
                                className="primary-button"
                            >
                                Apply Now →
                            </Link>
                        </div>
                    ))}
                </div>
            </section> */}

            {/* main section */}

            <main id="careers" className="flex-1">

                {/* <!-- Careers Hero --> */}
                <section className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                            <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                                <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                                <span className="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">CAREERS AT ZENGS SOFTWARE </span>
                            </div>
                            <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-[clamp(2.125rem,9vw,3.75rem)] leading-tight text-light-secondary text-balance">
                                Build Meaningful Software With Engineers Who Care About Craft
                            </h1>
                            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">
                                Join a collaborative engineering culture where autonomy, clean architecture, and continuous learning come together.
                            </p>
                            <div className="pt-2">
                                <a href="#openings" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span className="font-body text-label-md md:text-label-lg" data-design-text-token="label-lg">View Open Positions</span>
                                </a>
                            </div>
                        </div>
                        <div className="lg:col-span-5 hidden md:block">
                            <div className="bg-light-surface border border-light-outline rounded-xl p-3 shadow-sm">
                                <img src="images/image_1.png" alt="Lala Infotech engineering team collaborating" className="w-full h-auto rounded-lg object-cover" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Why Work With Us, Culture & Benefits --> */}
                <section className="bg-light-surface py-12 md:py-section-lg border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                            <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">CULTURE &amp; BENEFITS</span>
                            <h2 className="font-headline text-headline-lg text-light-secondary text-balance hidden md:block" data-design-text-token="headline-lg">
                                Why Work With Lala Infotech
                            </h2>
                            <p className="font-body text-body-md text-light-on-surface-variant text-pretty hidden md:block" data-design-text-token="body-md">
                                We invest in senior mentorship, calm sprint cadences, and modern tooling so you can do your best engineering work.
                            </p>
                        </div>
                        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-gutter-md">
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-5 flex flex-col gap-gutter-xs">
                                <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">laptop_mac</span>
                                <h3 className="font-headline text-title-md text-light-on-surface mt-1" data-design-text-token="title-md">Hybrid &amp; Flexible Hours</h3>
                                <p className="font-body text-body-sm text-light-on-surface-variant hidden md:block" data-design-text-token="body-sm">Core collaboration windows with deep-work flexibility.</p>
                            </div>
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-5 flex flex-col gap-gutter-xs">
                                <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">school</span>
                                <h3 className="font-headline text-title-md text-light-on-surface mt-1" data-design-text-token="title-md">Learning &amp; Certifications</h3>
                                <p className="font-body text-body-sm text-light-on-surface-variant hidden md:block" data-design-text-token="body-sm">Annual budget for cloud, AI, and engineering courses.</p>
                            </div>
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-5 flex flex-col gap-gutter-xs">
                                <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">health_and_safety</span>
                                <h3 className="font-headline text-title-md text-light-on-surface mt-1" data-design-text-token="title-md">Comprehensive Health Cover</h3>
                                <p className="font-body text-body-sm text-light-on-surface-variant hidden md:block" data-design-text-token="body-sm">Medical coverage and wellness support for you and family.</p>
                            </div>
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-5 flex flex-col gap-gutter-xs">
                                <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">trending_up</span>
                                <h3 className="font-headline text-title-md text-light-on-surface mt-1" data-design-text-token="title-md">Clear Growth Tracks</h3>
                                <p className="font-body text-body-sm text-light-on-surface-variant hidden md:block" data-design-text-token="body-sm">Transparent IC and architecture leadership progression.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Current Job Openings --> */}
                <section id="openings" className="bg-light-surface-subtle py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-gutter-lg">
                        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-8">
                            <div className="flex flex-col gap-gutter-xs">
                                <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">OPEN ROLES • SAMPLE LISTINGS</span>
                                <h2 className="font-headline text-[clamp(1.875rem,7vw,3rem)] leading-tight text-light-secondary" data-design-text-token="display-md">Current Job Openings</h2>
                            </div>
                            <div className="flex flex-wrap items-center gap-gutter-sm">
                                <button type="button" data-dept="all" className="job-filter px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-label-md">
                                    <span data-design-text-token="label-md">All (3)</span>
                                </button>
                                <button type="button" data-dept="engineering" className="job-filter px-4 py-2 rounded-full bg-light-surface border border-light-outline text-light-on-surface font-body text-label-md">
                                    <span data-design-text-token="label-md">Engineering</span>
                                </button>
                                <button type="button" data-dept="ai" className="job-filter px-4 py-2 rounded-full bg-light-surface border border-light-outline text-light-on-surface font-body text-label-md">
                                    <span data-design-text-token="label-md">AI &amp; Data</span>
                                </button>
                                <button type="button" data-dept="design" className="job-filter px-4 py-2 rounded-full bg-light-surface border border-light-outline text-light-on-surface font-body text-label-md">
                                    <span data-design-text-token="label-md">Design (0)</span>
                                </button>
                            </div>
                        </div>

                        {/* <!-- Job List --> */}
                        <div id="job-list" className="flex flex-col gap-gutter-md">
                            <article data-dept="engineering" className="job-card bg-light-surface border border-light-outline rounded-lg p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-8">
                                <div className="flex flex-col gap-gutter-xs max-w-2xl">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm">
                                        <h3 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Senior Full-Stack Engineer (React &amp; Django)</h3>
                                        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-primary font-mono text-mono-sm w-fit" data-design-text-token="mono-sm">Full-Time</span>
                                    </div>
                                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                        Location: Hybrid / Remote • Experience: 4+ Years
                                    </p>
                                    <p className="font-body text-body-md text-light-on-surface-variant pt-1" data-design-text-token="body-md">
                                        Architect and deliver enterprise web applications using React.js, Python Django REST Framework, and MySQL.
                                    </p>
                                </div>
                                <a href="#apply" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full md:w-auto shrink-0 inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span className="font-body text-label-lg" data-design-text-token="label-lg">Apply Now</span>
                                </a>
                            </article>

                            <article data-dept="ai" className="job-card bg-light-surface border border-light-outline rounded-lg p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-8">
                                <div className="flex flex-col gap-gutter-xs max-w-2xl">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm">
                                        <h3 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Applied AI / ML Engineer</h3>
                                        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-primary font-mono text-mono-sm w-fit" data-design-text-token="mono-sm">Full-Time</span>
                                    </div>
                                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                        Location: On-site / Hybrid • Experience: 3+ Years
                                    </p>
                                    <p className="font-body text-body-md text-light-on-surface-variant pt-1" data-design-text-token="body-md">
                                        Build production RAG pipelines, document extraction models, and evaluation harnesses for enterprise clients.
                                    </p>
                                </div>
                                <a href="#apply" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full md:w-auto shrink-0 inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span className="font-body text-label-lg" data-design-text-token="label-lg">Apply Now</span>
                                </a>
                            </article>

                            <article data-dept="engineering" className="job-card bg-light-surface border border-light-outline rounded-lg p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-8">
                                <div className="flex flex-col gap-gutter-xs max-w-2xl">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm">
                                        <h3 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Mobile Application Developer (React Native)</h3>
                                        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-primary font-mono text-mono-sm w-fit" data-design-text-token="mono-sm">Full-Time</span>
                                    </div>
                                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                        Location: Remote • Experience: 2–4 Years
                                    </p>
                                    <p className="font-body text-body-md text-light-on-surface-variant pt-1" data-design-text-token="body-md">
                                        Develop cross-platform iOS and Android applications with offline-first sync and clean REST API integration.
                                    </p>
                                </div>
                                <a href="#apply" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full md:w-auto shrink-0 inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span className="font-body text-label-lg" data-design-text-token="label-lg">Apply Now</span>
                                </a>
                            </article>
                        </div>

                        {/* <!-- Empty State (shown when Design filter is clicked) --> */}
                        <div id="empty-jobs" hidden className="bg-light-surface border border-light-outline rounded-lg p-12 text-center flex flex-col items-center gap-gutter-sm">
                            <span className="material-symbols-outlined text-display-md text-light-on-surface-variant" aria-hidden="true">work_off</span>
                            <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">No Open Roles in This Department</h3>
                            <p className="font-body text-body-md text-light-on-surface-variant max-w-md" data-design-text-token="body-md">
                                We don&#39;t have an active opening here right now, but we welcome speculative applications from talented specialists.
                            </p>
                            <button type="button" id="reset-job-filter" className="mt-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-md">
                                <span data-design-text-token="label-md">View All Openings</span>
                            </button>
                        </div>
                    </div>
                </section>

            </main>

            {/* end main */}


            {/* footer */}
            <Footer />
        </>
    );
}


export default Careers