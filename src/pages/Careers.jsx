import React, { useState } from 'react'
import Header from '../components/Header';
import "./pages.css"
import Footer from '../components/Footer';


function Careers() {
    const [isJobHiring, setIsJobHiring] = useState(true);
    const [selectedDept, setSelectedDept] = useState("all");

    const benefits = [
        {
            id: 1,
            icon: "laptop_mac",
            title: "Hybrid & Flexible Hours",
            description:
                "Core collaboration windows with deep-work flexibility."
        },
        {
            id: 2,
            icon: "school",
            title: "Learning & Certifications",
            description:
                "Annual budget for cloud, AI, and engineering courses."
        },
        {
            id: 3,
            icon: "health_and_safety",
            title: "Comprehensive Health Cover",
            description:
                "Medical coverage and wellness support for you and family."
        },
        {
            id: 4,
            icon: "trending_up",
            title: "Clear Growth Tracks",
            description:
                "Transparent IC and architecture leadership progression."
        }
    ];

    //    departments

    const departments = [
        {
            id: 1,
            value: "all",
            label: "All",
            count: 3
        },
        {
            id: 2,
            value: "engineering",
            label: "Engineering",
            count: null
        },
        {
            id: 3,
            value: "ai",
            label: "AI & Data",
            count: null
        },
        {
            id: 4,
            value: "design",
            label: "Design",
            count: 0
        }
    ];

    // jobs postings

    const jobs = [
        {
            id: 1,
            department: "engineering",
            title: "Senior Full-Stack Engineer (React & Django)",
            employmentType: "Full-Time",
            location: "Hybrid / Remote",
            experience: "4+ Years",
            description:
                "Architect and deliver enterprise web applications using React.js, Python Django REST Framework, and MySQL.",
            applyLink: "#apply"
        },
        {
            id: 2,
            department: "ai",
            title: "Applied AI / ML Engineer",
            employmentType: "Full-Time",
            location: "On-site / Hybrid",
            experience: "3+ Years",
            description:
                "Build production RAG pipelines, document extraction models, and evaluation harnesses for enterprise clients.",
            applyLink: "#apply"
        },
        {
            id: 3,
            department: "engineering",
            title: "Mobile Application Developer (React Native)",
            employmentType: "Full-Time",
            location: "Remote",
            experience: "2–4 Years",
            description:
                "Develop cross-platform iOS and Android applications with offline-first sync and clean REST API integration.",
            applyLink: "#apply"
        }
    ];

    return (
        <>
            <Header />


            <main id="careers" className="flex-1">

                {/* <!-- Careers Hero --> */}
                <section className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                            <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                                <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                                <span className="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">CAREERS AT ZENGS SOFTWARE </span>
                            </div>
                            <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-headline-md md:text-[clamp(2.125rem,9vw,3.75rem)] leading-tight text-light-secondary text-balance">
                                Build Meaningful Software With Engineers Who Care About Craft
                            </h1>
                            <p className="font-body text-body-sm sm:text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">
                                Join a collaborative engineering culture where autonomy, clean architecture, and continuous learning come together.
                            </p>
                            <div className="pt-2">
                                <a href="#openings" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span className="font-body text-label-sm sm:text-label-md md:text-label-lg" data-design-text-token="label-lg">View Open Positions</span>
                                </a>
                            </div>
                        </div>
                        <div className="lg:col-span-5 hidden md:block">
                            <div className="bg-light-surface border border-light-outline rounded-xl p-3 shadow-sm">
                                <img src="images/Aboutimage1.png" alt="Lala Infotech engineering team collaborating" className="w-full h-auto rounded-lg object-cover" />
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
                                Why Work With ZENGS SOFTWARE SOLUTION
                            </h2>
                            <p className="font-body text-body-md text-light-on-surface-variant text-pretty hidden md:block" data-design-text-token="body-md">
                                We invest in senior mentorship, calm sprint cadences, and modern tooling so you can do your best engineering work.
                            </p>
                        </div>

                        {/* beenefits */}
                        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-gutter-md">
                            {benefits.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-light-surface-subtle border border-light-outline rounded-lg p-4 md:p-5 flex flex-col gap-gutter-xs"
                                >
                                    <span className="material-symbols-outlined text-headline-sm text-light-primary">
                                        {item.icon}
                                    </span>

                                    <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface mt-1">
                                        {item.title}
                                    </h3>

                                    <p className="font-body text-body-sm text-light-on-surface-variant hidden md:block">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* <!-- Current Job Openings --> */}
                <section id="openings" className="bg-light-surface-subtle py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-gutter-lg">
                        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-8">
                            <div className="flex flex-col gap-gutter-xs">
                                <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">OPEN ROLES • SAMPLE LISTINGS</span>
                                <h2 className="font-headline text-headline-md md:text-[clamp(1.875rem,7vw,3rem)] leading-tight text-light-secondary" data-design-text-token="display-md">Current Job Openings</h2>
                            </div>

                            {/* departments */}
                            <div className="flex flex-wrap items-center gap-gutter-sm">
                                {departments.map((dept) => {
                                    if (isJobHiring) {
                                        return (
                                            <button
                                                key={dept.id}
                                                type="button"
                                                onClick={() => setSelectedDept(dept.value)}
                                                data-dept={dept.value}
                                                className={`job-filter cursor-pointer
 px-4 py-2 rounded-full font-body text-label-md ${selectedDept === dept.value
                                                        ? "bg-light-primary text-light-on-primary"
                                                        : "bg-light-surface border border-light-outline text-light-on-surface"
                                                    }`}
                                            >
                                                {dept.label}
                                                {dept.count !== null && ` (${dept.count})`}
                                            </button>
                                        );
                                    }

                                    return null;
                                })}
                            </div>

                        </div>


                        {jobs.filter((job) => selectedDept === "all" || job.department === selectedDept).length > 0 ? (
                            // Job List
                            <div id="job-list" className="flex flex-col gap-gutter-md">
                                {jobs.filter((job) => selectedDept === "all" || job.department === selectedDept).map((job) => (

                                    <article
                                        key={job.id}
                                        data-dept={job.department}
                                        className="job-card bg-light-surface border border-light-outline rounded-lg p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-8"
                                    >
                                        <div className="flex flex-col gap-gutter-xs max-w-2xl">
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm">
                                                <h3 className="font-headline text-title-sm md:text-title-lg text-light-on-surface">
                                                    {job.title}
                                                </h3>

                                                <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-primary font-mono text-[8px] md:text-mono-sm w-fit">
                                                    {job.employmentType}
                                                </span>
                                            </div>

                                            <p className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant">
                                                Location: {job.location} • Experience: {job.experience}
                                            </p>

                                            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant pt-1">
                                                {job.description}
                                            </p>
                                        </div>

                                        <a
                                            href={job.applyLink}
                                            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors"
                                        >
                                            <span className="font-body text-label-md md:text-label-lg">
                                                Apply Now
                                            </span>
                                        </a>
                                    </article> 



                                ))}
                            </div>
                        ) : (
                            // Empty State
                            <div
                                id="empty-jobs"
                                className="bg-light-surface border border-light-outline rounded-lg p-12 text-center flex flex-col items-center gap-gutter-sm"
                            >
                                <span className="material-symbols-outlined text-display-md text-light-on-surface-variant" aria-hidden="true">
                                    work_off
                                </span>

                                <h3 className="font-headline text-headline-sm text-light-on-surface">
                                    No Open Roles in This Department
                                </h3>

                                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                                    We don't have an active opening here right now, but we welcome speculative applications from talented specialists.
                                </p>

                                <button
                                    type="button"
                                    id="reset-job-filter"
                                    className="mt-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-md"
                                >
                                    View All Openings
                                </button>
                            </div>
                        )}



                    </div>
                </section>

            </main >

            {/* end main */}


            {/* footer */}
            <Footer />
        </>
    );
}


export default Careers